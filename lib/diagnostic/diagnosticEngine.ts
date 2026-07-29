import { analyzeQuestionnaire } from "../analysis/engine";
import type { DiagnosticEngineResult, MaturityScore } from "../../types/diagnostic";
import type {
  DocumentCategory,
  LegalFormRecommendation,
  NextStep,
  RequiredDocument,
} from "../../types/analysis";
import type { CompletedQuestionnaireAnswers } from "../../types/questionnaire";
import type { DiagnosticReport, ReportItem } from "../../types/report";

import { generateDiagnosticReport } from "./reportGenerator";
import { pruneHiddenAnswers } from "./ruleEngine";

function toLegacyScore(score: MaturityScore) {
  const legacyLevel = {
    "to-structure": "exploration",
    "in-preparation": "framing",
    "well-prepared": "ready",
    "launch-ready": "priority",
  } as const;

  return {
    value: score.score,
    maximum: 100 as const,
    level: legacyLevel[score.level],
    label: score.label,
    components: score.components.map((item) => ({
      key: item.id,
      label: item.label,
      points: item.points,
      maximum: item.maximum,
    })),
    reasons: [score.explanation],
  };
}

function toLegacyLegalForm(report: DiagnosticReport): LegalFormRecommendation {
  const { primary, alternatives } = report.legalFormRecommendations;
  const secondScore = report.legalFormRecommendations.considered[1]?.score ?? 0;
  const scoreGap = primary.score - secondScore;

  return {
    code: primary.code,
    label: primary.label,
    confidence: scoreGap >= 12 ? "high" : scoreGap >= 5 ? "medium" : "low",
    reasons: primary.reasons.length
      ? primary.reasons
      : [report.legalFormRecommendations.explanation],
    alternatives: alternatives.map((candidate) => ({
      code: candidate.code,
      label: candidate.label,
      reason: candidate.reasons[0] ?? "Alternative à comparer avant décision.",
    })),
  };
}

function inferDocumentCategory(item: ReportItem): DocumentCategory {
  if (item.id.includes("identity")) return "identity";
  if (item.id.includes("employment")) return "employment";
  if (item.id.includes("financial") || item.id.includes("capital")) return "finance";
  return "company";
}

function toLegacyDocuments(report: DiagnosticReport): RequiredDocument[] {
  return report.documents.map((item) => ({
    id: item.source.reference,
    label: item.title,
    category: inferDocumentCategory(item),
    required: item.priority === "urgent",
    reason: `${item.why} Risque évité : ${item.riskAvoided}`,
  }));
}

function toLegacyNextSteps(report: DiagnosticReport): NextStep[] {
  return report.roadmap.map((item) => ({
    order: item.order,
    title: item.title,
    description: `${item.description} ${item.why}`,
    priority:
      item.priority === "urgent"
        ? "now"
        : item.priority === "important"
          ? "next"
          : "later",
  }));
}

export function runDiagnostic(
  answers: CompletedQuestionnaireAnswers,
): DiagnosticEngineResult {
  const sanitizedAnswers = pruneHiddenAnswers(answers) as CompletedQuestionnaireAnswers;
  const report = generateDiagnosticReport(sanitizedAnswers);
  const legacyAnalysis = analyzeQuestionnaire(sanitizedAnswers);

  return {
    report,
    analysis: {
      ...legacyAnalysis,
      rulesVersion: report.rulesVersion,
      score: toLegacyScore(report.score),
      recommendedLegalForm: toLegacyLegalForm(report),
      documents: toLegacyDocuments(report),
      nextSteps: toLegacyNextSteps(report),
      disclaimer: report.disclaimer,
    },
  };
}
