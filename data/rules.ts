import type {
  DiagnosticCondition,
  DiagnosticRule,
  MaturityLevel,
} from "../types/diagnostic";
import type { QuestionId } from "../types/questionnaire";

export const DIAGNOSTIC_RULES_VERSION = "3.0.0";

export const QUESTION_VISIBILITY_RULES: Partial<Record<QuestionId, DiagnosticCondition>> =
  {
    plansEmployees: {
      field: "activityDomain",
      operator: "equals",
      value: "artisan",
    },
    salesScope: {
      field: "activityDomain",
      operator: "equals",
      value: "commerce",
    },
    permitsStatus: {
      field: "activityDomain",
      operator: "equals",
      value: "regulated",
    },
    keepEmployment: {
      field: "employmentStatus",
      operator: "equals",
      value: "salaried",
    },
  };

export const MATURITY_LEVELS: readonly {
  level: MaturityLevel;
  maximum: number;
  label: string;
}[] = [
  { level: "to-structure", maximum: 40, label: "Projet à structurer" },
  { level: "in-preparation", maximum: 70, label: "Projet en préparation" },
  { level: "well-prepared", maximum: 90, label: "Projet bien préparé" },
  { level: "launch-ready", maximum: 100, label: "Projet prêt au lancement" },
] as const;

export const SCORE_WEIGHTS = {
  projectStage: 20,
  legalClarity: 15,
  activityDefinition: 15,
  timeline: 10,
  needsDefinition: 10,
  operatingReadiness: 15,
  riskReadiness: 15,
} as const;

export const SCORE_POINTS = {
  projectStage: { idea: 6, ready: 16, active: 20 },
  legalClarity: { undecided: 5, other: 8, defined: 15 },
  activityDefinition: {
    minimumLength: 12,
    detailedLength: 40,
    comprehensiveLength: 100,
    minimum: 6,
    detailed: 11,
    comprehensive: 15,
  },
  timeline: {
    exploring: 2,
    "3-6-months": 5,
    "1-3-months": 7,
    "1-month": 9,
    "0-30-days": 10,
    now: 10,
  },
  needsDefinition: { one: 4, two: 6, three: 8, fourOrMore: 10 },
  permits: { obtained: 15, inProgress: 9, notObtained: 3 },
  operatingReadiness: {
    teamByStage: { idea: 1, ready: 3, active: 5 },
    employment: {
      independent: 5,
      transitionPlanned: 5,
      concurrent: 3,
      undecided: 2,
      other: 3,
    },
    domain: { ready: 5, intermediate: 3, early: 1, unknown: 2 },
  },
  riskReadiness: {
    commerce: { switzerland: 15, international: 10, unknown: 4 },
    artisan: { noEmployees: 15, employeesLater: 12, employeesPlanned: 9 },
    concurrentEmployment: 10,
    otherDomain: 8,
  },
} as const;

// Conservé comme extension publique du moteur. Les règles du Sprint 3 sont
// désormais portées par les bibliothèques spécialisées de /data.
export const REPORT_RULES: readonly DiagnosticRule[] = [];
