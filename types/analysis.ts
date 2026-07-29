import type { CompletedQuestionnaireAnswers } from "./questionnaire";

export type AnalysisInput = Pick<
  CompletedQuestionnaireAnswers,
  "stage" | "canton" | "legalForm" | "activity" | "teamSize" | "services" | "timeline"
>;

export type LegalFormCode = "individual" | "sarl" | "sa" | "association" | "other";

export type RecommendationCode = LegalFormCode | "expert-review";

export type ConfidenceLevel = "low" | "medium" | "high";

export type ScoreLevel = "exploration" | "framing" | "ready" | "priority";

export type ScoreComponent = {
  key: string;
  label: string;
  points: number;
  maximum: number;
};

export type ReadinessScore = {
  value: number;
  maximum: 100;
  level: ScoreLevel;
  label: string;
  components: ScoreComponent[];
  reasons: string[];
};

export type LegalFormAlternative = {
  code: LegalFormCode;
  label: string;
  reason: string;
};

export type LegalFormRecommendation = {
  code: RecommendationCode;
  label: string;
  confidence: ConfidenceLevel;
  reasons: string[];
  alternatives: LegalFormAlternative[];
};

export type MoneyRange = {
  currency: "CHF";
  min: number;
  max: number;
};

export type CapitalRequirement = {
  minimumCapital: number;
  minimumPaidIn: number;
  note: string;
};

export type BudgetEstimate = {
  setup: MoneyRange;
  recurringMonthly: MoneyRange | null;
  capitalRequirement: CapitalRequirement | null;
  assumptions: string[];
};

export type TimelineEstimate = {
  minWeeks: number;
  maxWeeks: number;
  label: string;
  assumptions: string[];
};

export type DocumentCategory = "identity" | "company" | "finance" | "tax" | "employment";

export type RequiredDocument = {
  id: string;
  label: string;
  category: DocumentCategory;
  required: boolean;
  reason: string;
};

export type NextStepPriority = "now" | "next" | "later";

export type NextStep = {
  order: number;
  title: string;
  description: string;
  priority: NextStepPriority;
};

export type QuestionnaireAnalysis = {
  rulesVersion: string;
  score: ReadinessScore;
  recommendedLegalForm: LegalFormRecommendation;
  budget: BudgetEstimate;
  timeline: TimelineEstimate;
  documents: RequiredDocument[];
  nextSteps: NextStep[];
  disclaimer: string;
};
