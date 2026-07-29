import type { LegalFormCode } from "../../types/analysis";

export const ANALYSIS_RULES_VERSION = "1.0.0";

export const ANALYSIS_DISCLAIMER =
  "Cette analyse est une estimation indicative fondée uniquement sur les réponses fournies. Elle ne constitue pas un conseil juridique, fiscal ou financier et doit être confirmée par un professionnel qualifié.";

export const LEGAL_FORM_LABELS: Record<LegalFormCode, string> = {
  individual: "Raison individuelle",
  sarl: "Sàrl",
  sa: "SA",
  association: "Association ou fondation",
  other: "Structure actuelle",
};

export const SCORE_RULES = {
  maturity: {
    maximum: 30,
    points: { idea: 10, ready: 25, active: 30 },
  },
  legalClarity: {
    maximum: 20,
    undecided: 5,
    other: 10,
    defined: 20,
  },
  timeline: {
    maximum: 20,
    points: {
      exploring: 5,
      "3-6-months": 12,
      "1-3-months": 16,
      "1-month": 20,
      "0-30-days": 20,
      now: 20,
    },
  },
  needs: {
    maximum: 20,
    pointsByDefinedNeedCount: [6, 10, 14, 17, 20],
  },
  activity: {
    maximum: 10,
    short: 4,
    detailed: 7,
    comprehensive: 10,
    detailedFromCharacters: 40,
    comprehensiveFromCharacters: 100,
  },
  levels: {
    framingFrom: 40,
    readyFrom: 60,
    priorityFrom: 80,
  },
} as const;

export type CostRange = readonly [min: number, max: number];

export const CREATION_BASE_BUDGET: Record<"individual" | "sarl" | "sa", CostRange> = {
  individual: [500, 1_200],
  sarl: [2_200, 4_000],
  sa: [3_500, 6_500],
};

export const ACTIVE_BASE_BUDGET: Record<LegalFormCode, CostRange> = {
  individual: [500, 1_200],
  sarl: [700, 1_600],
  sa: [1_000, 2_500],
  association: [800, 2_000],
  other: [1_000, 2_500],
};

export const CREATION_SERVICE_SETUP_BUDGET: Record<string, CostRange> = {
  incorporation: [0, 0],
  "legal-form": [200, 600],
  "business-plan": [1_200, 3_000],
  accounting: [300, 800],
  tax: [250, 700],
  insurance: [350, 900],
  guidance: [500, 1_200],
};

export const ACTIVE_SERVICE_SETUP_BUDGET: Record<string, CostRange> = {
  accounting: [250, 700],
  tax: [200, 500],
  payroll: [300, 900],
  vat: [150, 400],
  digital: [800, 2_500],
  advisory: [400, 1_200],
  guidance: [300, 800],
};

export const CREATION_SERVICE_MONTHLY_BUDGET: Record<string, CostRange> = {
  accounting: [180, 450],
  tax: [60, 160],
  insurance: [80, 220],
};

export const ACTIVE_SERVICE_MONTHLY_BUDGET: Record<string, CostRange> = {
  accounting: [250, 650],
  tax: [80, 220],
  payroll: [80, 150],
  vat: [60, 160],
  advisory: [200, 600],
};

export const CREATION_TEAM_SETUP_BUDGET: Record<string, CostRange> = {
  "1": [0, 0],
  "2": [100, 300],
  "3": [200, 500],
  "4+": [400, 1_000],
};

export const ACTIVE_TEAM_SETUP_BUDGET: Record<string, CostRange> = {
  solo: [0, 0],
  "2-5": [200, 600],
  "6-20": [600, 1_500],
  "21+": [1_500, 4_000],
};

export const CREATION_TEAM_MONTHLY_BUDGET: Record<string, CostRange> = {
  "1": [0, 0],
  "2": [100, 250],
  "3": [200, 500],
  "4+": [400, 900],
};

export const ACTIVE_TEAM_MONTHLY_BUDGET: Record<string, CostRange> = {
  solo: [0, 0],
  "2-5": [100, 300],
  "6-20": [400, 1_200],
  "21+": [1_200, 3_000],
};

export const CREATION_BASE_TIMELINE: Record<"individual" | "sarl" | "sa", CostRange> = {
  individual: [1, 2],
  sarl: [3, 5],
  sa: [4, 7],
};
