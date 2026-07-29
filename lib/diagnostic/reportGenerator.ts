import { findCanton } from "../../data/cantons";
import { DOCUMENTS } from "../../data/documents";
import { INSURANCES } from "../../data/insurances";
import { findLegalForm } from "../../data/legalForms";
import { PROCEDURES } from "../../data/procedures";
import { findProfessionProfile } from "../../data/professions";
import { RECOMMENDATIONS } from "../../data/recommendations";
import { DIAGNOSTIC_RULES_VERSION } from "../../data/rules";
import { KNOWLEDGE_SOURCES } from "../../data/sources";
import { VIGILANCE_POINTS } from "../../data/vigilancePoints";
import type { DiagnosticAnswers } from "../../types/diagnostic";
import type {
  InsuranceDefinition,
  KnowledgeDefinition,
  LegalFormCandidate,
} from "../../types/knowledge";
import type {
  DiagnosticReport,
  InsuranceReportItem,
  ReportItem,
  ReportAlertLevel,
  ReportItemSource,
  ReportPriority,
  ReportPriorityLabel,
  ReportSection,
  ReportSectionId,
} from "../../types/report";

import { createDiagnosticContext } from "./contextEngine";
import { selectApplicableDefinitions } from "./ruleEngine";
import { calculateMaturityScore } from "./scoreEngine";

const REPORT_DISCLAIMER =
  "Rapport indicatif fondé sur les réponses déclarées et sur des sources officielles consultées à la version des règles indiquée. Il ne constitue pas un conseil juridique, fiscal, assurantiel ou financier. Les seuils, exceptions, exigences cantonales et conditions propres à la profession doivent être confirmés avant décision.";

const PRIORITY_ORDER: Record<ReportPriority, number> = {
  urgent: 0,
  important: 1,
  optimization: 2,
};

const PRIORITY_LABELS: Record<ReportPriority, ReportPriorityLabel> = {
  urgent: "URGENT",
  important: "IMPORTANT",
  optimization: "OPTIMISATION",
};

const SECTION_TITLES: Record<ReportSectionId, string> = {
  roadmap: "Feuille de route",
  procedures: "Démarches",
  documents: "Documents à préparer",
  insurances: "Assurances",
  obligations: "Obligations à confirmer",
  recommendations: "Recommandations",
  alerts: "Points de vigilance",
  nextActions: "Prochaines actions",
};

function getEstimatedTime(definition: KnowledgeDefinition) {
  return "estimatedTime" in definition && typeof definition.estimatedTime === "string"
    ? definition.estimatedTime
    : undefined;
}

function getAlertLevel(definition: KnowledgeDefinition): ReportAlertLevel | undefined {
  if (!("severity" in definition)) return undefined;

  const levels: Record<string, ReportAlertLevel> = {
    blocking: "urgent",
    high: "important",
    medium: "attention",
  };

  return typeof definition.severity === "string"
    ? levels[definition.severity]
    : undefined;
}

function toReportItem(
  definition: KnowledgeDefinition,
  source: ReportItemSource,
): ReportItem {
  return {
    id: `${source.kind}:${definition.id}`,
    title: definition.title,
    description: definition.description,
    priority: definition.priority,
    priorityLabel: PRIORITY_LABELS[definition.priority],
    order: definition.order,
    why: definition.why,
    importance: definition.importance,
    riskAvoided: definition.riskAvoided,
    sourceIds: [...definition.sourceIds],
    source,
    estimatedTime: getEstimatedTime(definition),
    alertLevel: getAlertLevel(definition),
  };
}

function toInsuranceReportItem(definition: InsuranceDefinition): InsuranceReportItem {
  return {
    ...toReportItem(definition, {
      kind: "insurance",
      reference: definition.id,
    }),
    requirement: definition.requirement,
    professions: [...definition.professions],
  };
}

function legalFormItem(
  candidate: LegalFormCandidate,
  primary: boolean,
  undecided: boolean,
): ReportItem {
  const definition = findLegalForm(candidate.code);
  const priority: ReportPriority = primary
    ? undecided
      ? "urgent"
      : "important"
    : "optimization";

  return {
    id: `legal-form:${candidate.code}`,
    title: primary
      ? `Forme recommandée : ${candidate.label}`
      : `Alternative à comparer : ${candidate.label}`,
    description:
      definition?.description ?? "Forme juridique à confirmer avec un spécialiste.",
    priority,
    priorityLabel: PRIORITY_LABELS[priority],
    order: primary ? 10 : 20 + candidate.rank,
    why:
      candidate.reasons.join(" ") ||
      "Cette forme reste dans la comparaison faute de signaux suffisants pour l’écarter.",
    importance:
      definition?.useCases.join(" ") ??
      "La forme influence la responsabilité, le capital et l’administration.",
    riskAvoided:
      candidate.caveats.join(" ") ||
      "Éviter une structure inadaptée aux engagements réels du projet.",
    sourceIds: [...(definition?.sourceIds ?? [])],
    source: { kind: "system", reference: `legal-form:${candidate.code}` },
  };
}

function sortAndDedupe<Item extends ReportItem>(items: readonly Item[]): Item[] {
  const uniqueItems = new Map<string, Item>();

  for (const item of items) {
    const semanticKey = item.title.trim().toLocaleLowerCase("fr-CH");
    if (!uniqueItems.has(semanticKey)) uniqueItems.set(semanticKey, item);
  }

  return [...uniqueItems.values()].sort(
    (left, right) =>
      PRIORITY_ORDER[left.priority] - PRIORITY_ORDER[right.priority] ||
      left.order - right.order ||
      left.title.localeCompare(right.title, "fr-CH"),
  );
}

function createRoadmap(procedures: readonly ReportItem[]) {
  return sortAndDedupe(procedures).map((item, index) => ({
    ...item,
    id: `roadmap:${item.source.reference}`,
    order: index + 1,
    source: { kind: "procedure" as const, reference: item.source.reference },
  }));
}

function buildAnalysis(
  score: ReturnType<typeof calculateMaturityScore>,
  profileLabel: string,
) {
  return {
    strengths: score.components
      .filter((item) => item.points / item.maximum >= 0.75)
      .map((item) => item.explanation),
    attentionPoints: score.components
      .filter((item) => item.points / item.maximum < 0.65)
      .map((item) => item.explanation),
    assumptions: [
      "Le moteur utilise uniquement les réponses fournies et n’infère ni chiffre d’affaires, ni salaire, ni capital disponible.",
      `Le domaine « ${profileLabel} » est une catégorie générale : les exigences de la profession exacte restent à confirmer.`,
      "Les règles nationales doivent être complétées par les exigences cantonales et communales applicables.",
    ],
  };
}

export function generateDiagnosticReport(answers: DiagnosticAnswers): DiagnosticReport {
  if (!answers.stage) throw new Error("Le stade du projet est requis pour le rapport.");

  const context = createDiagnosticContext(answers);
  const score = calculateMaturityScore(answers);
  const profile = answers.activityDomain
    ? findProfessionProfile(answers.activityDomain)
    : undefined;
  const procedureItems = sortAndDedupe(
    selectApplicableDefinitions(PROCEDURES, context.values).map((definition) =>
      toReportItem(definition, { kind: "procedure", reference: definition.id }),
    ),
  );
  const documentItems = sortAndDedupe(
    selectApplicableDefinitions(DOCUMENTS, context.values).map((definition) =>
      toReportItem(definition, { kind: "document", reference: definition.id }),
    ),
  );
  const insuranceItems = sortAndDedupe(
    selectApplicableDefinitions(INSURANCES, context.values).map(toInsuranceReportItem),
  );
  const alertItems = sortAndDedupe(
    selectApplicableDefinitions(VIGILANCE_POINTS, context.values).map((definition) =>
      toReportItem(definition, {
        kind: "vigilance",
        reference: definition.id,
      }),
    ),
  );
  const legalFormItems = [
    legalFormItem(
      context.legalFormRecommendations.primary,
      true,
      answers.legalForm === "undecided",
    ),
    ...context.legalFormRecommendations.alternatives.map((candidate) =>
      legalFormItem(candidate, false, answers.legalForm === "undecided"),
    ),
  ];
  const recommendationItems = sortAndDedupe([
    ...legalFormItems,
    ...selectApplicableDefinitions(RECOMMENDATIONS, context.values).map((definition) =>
      toReportItem(definition, {
        kind: "recommendation",
        reference: definition.id,
      }),
    ),
  ]);
  const roadmap = createRoadmap(procedureItems);
  const obligations = insuranceItems.filter((item) => item.requirement !== "optional");
  const nextActions = roadmap
    .filter((item) => item.priority !== "optimization")
    .slice(0, 4);
  const sections: ReportSection[] = [
    { id: "roadmap", title: SECTION_TITLES.roadmap, items: roadmap },
    {
      id: "procedures",
      title: SECTION_TITLES.procedures,
      items: procedureItems,
    },
    { id: "documents", title: SECTION_TITLES.documents, items: documentItems },
    { id: "insurances", title: SECTION_TITLES.insurances, items: insuranceItems },
    { id: "obligations", title: SECTION_TITLES.obligations, items: obligations },
    {
      id: "recommendations",
      title: SECTION_TITLES.recommendations,
      items: recommendationItems,
    },
    { id: "alerts", title: SECTION_TITLES.alerts, items: alertItems },
    {
      id: "nextActions",
      title: SECTION_TITLES.nextActions,
      items: nextActions,
    },
  ];
  const selectedSourceIds = new Set(
    sections.flatMap((section) => section.items.flatMap((item) => item.sourceIds)),
  );

  return {
    schemaVersion: "2.0",
    rulesVersion: DIAGNOSTIC_RULES_VERSION,
    summary: {
      stage: answers.stage,
      canton: findCanton(answers.canton ?? "")?.label ?? answers.canton ?? "À préciser",
      activityDomain: profile?.label ?? answers.activityDomain ?? "À préciser",
      activity: answers.activity?.trim() ?? "",
      legalForm:
        findLegalForm(answers.legalForm ?? "")?.label ??
        (answers.legalForm === "undecided" ? "À déterminer" : answers.legalForm) ??
        "À préciser",
      teamSize: answers.teamSize ?? "À préciser",
      timeline: answers.timeline ?? "À préciser",
    },
    score,
    legalFormRecommendations: context.legalFormRecommendations,
    analysis: buildAnalysis(score, profile?.label ?? "Autre domaine"),
    roadmap,
    procedures: procedureItems,
    documents: documentItems,
    insurances: insuranceItems,
    obligations,
    recommendations: recommendationItems,
    alerts: alertItems,
    nextActions,
    sections,
    sources: KNOWLEDGE_SOURCES.filter((source) => selectedSourceIds.has(source.id)),
    disclaimer: REPORT_DISCLAIMER,
  };
}
