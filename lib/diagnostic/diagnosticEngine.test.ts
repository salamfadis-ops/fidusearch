import assert from "node:assert/strict";
import { test } from "node:test";

import { LEGAL_FORMS } from "../../data/legalForms";
import { KNOWLEDGE_SOURCES } from "../../data/sources";
import {
  DIAGNOSTIC_PHASES,
  getAnswerFeedback,
  getDiagnosticPhaseIndex,
} from "../questionnaire/experience";
import type { CompletedQuestionnaireAnswers } from "../../types/questionnaire";
import { runDiagnostic } from "./diagnosticEngine";
import { getVisibleQuestionIds, pruneHiddenAnswers } from "./ruleEngine";
import { calculateMaturityScore } from "./scoreEngine";

const commonAnswers = {
  canton: "GE",
  activity:
    "Le projet dispose d’une offre décrite, de clients identifiés et d’un modèle de revenus préparé pour son lancement en Suisse.",
  employmentStatus: "independent" as const,
  services: ["accounting"],
  contact: { firstName: "Alex", email: "alex@example.ch" },
};

const soloService: CompletedQuestionnaireAnswers = {
  ...commonAnswers,
  stage: "idea",
  activityDomain: "services",
  legalForm: "undecided",
  teamSize: "1",
  timeline: "3-6-months",
};

const artisanEmployer: CompletedQuestionnaireAnswers = {
  ...commonAnswers,
  stage: "ready",
  activityDomain: "artisan",
  legalForm: "undecided",
  plansEmployees: "yes",
  teamSize: "1",
  services: ["accounting", "insurance"],
  timeline: "0-30-days",
};

const internationalCommerce: CompletedQuestionnaireAnswers = {
  ...commonAnswers,
  stage: "ready",
  activityDomain: "commerce",
  legalForm: "undecided",
  salesScope: "international",
  teamSize: "4+",
  services: ["business-plan", "accounting", "tax"],
  timeline: "1-3-months",
};

const regulatedProfession: CompletedQuestionnaireAnswers = {
  ...commonAnswers,
  stage: "ready",
  activityDomain: "regulated",
  legalForm: "undecided",
  permitsStatus: "not-obtained",
  teamSize: "1",
  services: ["legal-form", "accounting"],
  timeline: "0-30-days",
};

const activeAssociation: CompletedQuestionnaireAnswers = {
  ...commonAnswers,
  stage: "active",
  activityDomain: "other",
  legalForm: "association",
  teamSize: "2-5",
  services: ["accounting", "tax"],
  timeline: "now",
};

test("conserve les questions conditionnelles du Sprint 2", () => {
  const artisanIds = getVisibleQuestionIds({
    activityDomain: "artisan",
    employmentStatus: "salaried",
  });
  assert(artisanIds.includes("plansEmployees"));
  assert(artisanIds.includes("keepEmployment"));
  assert(!artisanIds.includes("salesScope"));
  assert(!artisanIds.includes("permitsStatus"));

  const commerceIds = getVisibleQuestionIds({
    activityDomain: "commerce",
    employmentStatus: "independent",
  });
  assert(commerceIds.includes("salesScope"));
  assert(!commerceIds.includes("plansEmployees"));
});

test("supprime toujours les réponses devenues invisibles", () => {
  const pruned = pruneHiddenAnswers({
    activityDomain: "services",
    employmentStatus: "independent",
    plansEmployees: "yes",
    salesScope: "international",
    permitsStatus: "obtained",
    keepEmployment: "yes",
  });

  assert.equal(pruned.plansEmployees, undefined);
  assert.equal(pruned.salesScope, undefined);
  assert.equal(pruned.permitsStatus, undefined);
  assert.equal(pruned.keepEmployment, undefined);
});

test("conserve un score de maturité déterministe", () => {
  const firstScore = calculateMaturityScore(regulatedProfession);
  const secondScore = calculateMaturityScore({ ...regulatedProfession });

  assert.deepEqual(firstScore, secondScore);
  assert.equal(firstScore.score, 64);
  assert.equal(firstScore.label, "Projet en préparation");

  const obtainedScore = calculateMaturityScore({
    ...regulatedProfession,
    permitsStatus: "obtained",
  });
  assert.equal(obtainedScore.score, 80);
  assert.equal(obtainedScore.label, "Projet bien préparé");
});

test("recommande des formes différentes selon le profil", () => {
  assert.equal(
    runDiagnostic(soloService).report.legalFormRecommendations.primary.code,
    "individual",
  );
  assert.equal(
    runDiagnostic(artisanEmployer).report.legalFormRecommendations.primary.code,
    "sarl",
  );
  assert.equal(
    runDiagnostic(internationalCommerce).report.legalFormRecommendations.primary.code,
    "sa",
  );
  assert.equal(
    runDiagnostic(regulatedProfession).report.legalFormRecommendations.primary.code,
    "sarl",
  );
  assert.equal(
    runDiagnostic(activeAssociation).report.legalFormRecommendations.primary.code,
    "association",
  );
});

test("génère une feuille de route légère pour le prestataire solo", () => {
  const report = runDiagnostic(soloService).report;
  const procedureIds = report.procedures.map((item) => item.source.reference);

  assert(procedureIds.includes("avs-independent-registration"));
  assert(procedureIds.includes("commercial-register-assessment"));
  assert(!procedureIds.includes("open-capital-account"));
  assert(!procedureIds.includes("draft-articles"));
  assert(report.insurances.some((item) => item.id.includes("income-protection")));
});

test("génère le parcours employeur et société pour l’artisan", () => {
  const report = runDiagnostic(artisanEmployer).report;
  const procedureIds = report.procedures.map((item) => item.source.reference);

  assert(procedureIds.includes("open-capital-account"));
  assert(procedureIds.includes("draft-articles"));
  assert(procedureIds.includes("notarial-incorporation"));
  assert(procedureIds.includes("employer-compensation-fund"));
  assert(
    report.insurances.some(
      (item) => item.id.includes("insurance:laa") && item.requirement === "mandatory",
    ),
  );
  assert(report.insurances.some((item) => item.id.includes("inventory-insurance")));
  assert(report.documents.some((item) => item.id.includes("employment-plan")));
});

test("personnalise le commerce international et l’activité réglementée", () => {
  const commerce = runDiagnostic(internationalCommerce).report;
  assert(commerce.documents.some((item) => item.id.includes("international-flow-map")));
  assert(commerce.documents.some((item) => item.id.includes("financial-forecast")));
  assert(commerce.alerts.some((item) => item.id.includes("international-tax-treatment")));
  assert(commerce.insurances.some((item) => item.id.includes("cyber-insurance")));

  const regulated = runDiagnostic(regulatedProfession).report;
  assert.equal(regulated.alerts[0]?.priorityLabel, "URGENT");
  assert(regulated.alerts.some((item) => item.id.includes("permits-blocking")));
  assert(regulated.documents.some((item) => item.id.includes("diplomas-certificates")));
  assert(regulated.documents.some((item) => item.id.includes("permit-evidence")));
});

test("produit des étapes ordonnées, expliquées et sourcées", () => {
  const report = runDiagnostic(internationalCommerce).report;

  assert.deepEqual(
    report.roadmap.map((item) => item.order),
    report.roadmap.map((_, index) => index + 1),
  );

  for (const item of report.sections.flatMap((section) => section.items)) {
    assert(item.why.length > 0);
    assert(item.importance.length > 0);
    assert(item.riskAvoided.length > 0);
    assert(item.sourceIds.length > 0);
    assert(["URGENT", "IMPORTANT", "OPTIMISATION"].includes(item.priorityLabel));
    for (const sourceId of item.sourceIds) {
      assert(report.sources.some((source) => source.id === sourceId));
    }
  }

  assert(report.sources.length > 0);
  assert(
    report.sources.every((source) =>
      KNOWLEDGE_SOURCES.some((knownSource) => knownSource.id === source.id),
    ),
  );
});

test("les profils obtiennent des rapports réellement différents", () => {
  const reports = [
    soloService,
    artisanEmployer,
    internationalCommerce,
    regulatedProfession,
    activeAssociation,
  ].map((answers) => runDiagnostic(answers).report);
  const signatures = reports.map((report) =>
    JSON.stringify({
      legal: report.legalFormRecommendations.primary.code,
      roadmap: report.roadmap.map((item) => item.source.reference),
      documents: report.documents.map((item) => item.source.reference),
      insurances: report.insurances.map((item) => item.source.reference),
      alerts: report.alerts.map((item) => item.source.reference),
    }),
  );

  assert.equal(new Set(signatures).size, reports.length);
});

test("la base juridique contient les quatre formes et leurs capitaux", () => {
  assert.deepEqual(
    LEGAL_FORMS.map((form) => form.id),
    ["individual", "sarl", "sa", "association"],
  );
  assert.equal(LEGAL_FORMS.find((form) => form.id === "sarl")?.capital.minimum, 20_000);
  assert.equal(LEGAL_FORMS.find((form) => form.id === "sa")?.capital.minimum, 100_000);
  assert.equal(
    LEGAL_FORMS.find((form) => form.id === "sa")?.capital.minimumPaidIn,
    50_000,
  );
});

test("maintient la compatibilité de la page résultat", () => {
  const result = runDiagnostic(internationalCommerce);

  assert.equal(result.analysis.score.value, result.report.score.score);
  assert.equal(result.analysis.score.label, result.report.score.label);
  assert.equal(result.analysis.rulesVersion, "3.0.0");
  assert.equal(result.analysis.recommendedLegalForm.code, "sa");
  assert.equal(result.analysis.documents.length, result.report.documents.length);
  assert.equal(result.analysis.nextSteps.length, result.report.roadmap.length);
  assert.equal(result.report.summary.canton, "Genève");
  assert.equal(result.report.schemaVersion, "2.0");
});

test("structure la progression en six phases cohérentes", () => {
  assert.deepEqual(
    DIAGNOSTIC_PHASES.map((phase) => phase.label),
    [
      "Votre objectif",
      "Votre activité",
      "Votre projet",
      "Votre situation",
      "Votre lancement",
      "Analyse",
    ],
  );
  assert.equal(getDiagnosticPhaseIndex("stage"), 0);
  assert.equal(getDiagnosticPhaseIndex("activityDomain"), 1);
  assert.equal(getDiagnosticPhaseIndex("plansEmployees"), 2);
  assert.equal(getDiagnosticPhaseIndex("employmentStatus"), 3);
  assert.equal(getDiagnosticPhaseIndex("contact"), 4);
});

test("personnalise le feedback et les métadonnées d’expérience", () => {
  assert.notEqual(
    getAnswerFeedback("activityDomain", "artisan"),
    getAnswerFeedback("activityDomain", "commerce"),
  );
  assert.match(
    getAnswerFeedback("permitsStatus", "not-obtained") ?? "",
    /autorisations/i,
  );

  for (const answers of [soloService, artisanEmployer, internationalCommerce]) {
    const report = runDiagnostic(answers).report;
    assert(report.roadmap.every((item) => Boolean(item.estimatedTime)));
    assert(
      report.alerts.every((item) =>
        ["information", "attention", "important", "urgent"].includes(
          item.alertLevel ?? "information",
        ),
      ),
    );
  }
});
