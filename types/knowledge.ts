import type { DiagnosticCondition } from "./diagnostic";
import type { ActivityDomain } from "./questionnaire";

export type KnowledgePriority = "urgent" | "important" | "optimization";

export type KnowledgeExplanation = {
  why: string;
  importance: string;
  riskAvoided: string;
};

export type KnowledgeDefinition = KnowledgeExplanation & {
  id: string;
  title: string;
  description: string;
  priority: KnowledgePriority;
  order: number;
  condition?: DiagnosticCondition;
  sourceIds: readonly string[];
};

export type ProcedureDefinition = KnowledgeDefinition & {
  authority: "canton" | "commune" | "federal" | "private" | "multiple";
  estimatedTime: string;
};

export type DocumentCategory =
  | "identity"
  | "address"
  | "company"
  | "governance"
  | "capital"
  | "regulated"
  | "employment"
  | "finance"
  | "international";

export type DocumentDefinition = KnowledgeDefinition & {
  category: DocumentCategory;
};

export type InsuranceRequirement = "mandatory" | "conditional" | "optional";

export type InsuranceDefinition = KnowledgeDefinition & {
  requirement: InsuranceRequirement;
  professions: readonly (ActivityDomain | "all")[];
};

export type VigilanceDefinition = KnowledgeDefinition & {
  severity: "blocking" | "high" | "medium";
};

export type RecommendationDefinition = KnowledgeDefinition & {
  professions: readonly (ActivityDomain | "all")[];
};

export type SwissLegalFormCode = "individual" | "sarl" | "sa" | "association";

export type LegalFormCapital = {
  currency: "CHF";
  minimum: number;
  minimumPaidIn: number;
  description: string;
};

export type LegalFormRecommendationRule = {
  id: string;
  condition: DiagnosticCondition;
  points: number;
  reason: string;
};

export type LegalFormDefinition = {
  id: SwissLegalFormCode;
  label: string;
  description: string;
  advantages: readonly string[];
  disadvantages: readonly string[];
  capital: LegalFormCapital;
  liability: string;
  accounting: string;
  commercialRegister: string;
  useCases: readonly string[];
  recommendationRules: readonly LegalFormRecommendationRule[];
  sourceIds: readonly string[];
};

export type LegalFormCandidate = {
  code: SwissLegalFormCode;
  label: string;
  score: number;
  rank: number;
  reasons: string[];
  caveats: string[];
};

export type LegalFormRecommendationSet = {
  primary: LegalFormCandidate;
  alternatives: LegalFormCandidate[];
  considered: LegalFormCandidate[];
  explanation: string;
};

export type KnowledgeSource = {
  id: string;
  authority: string;
  title: string;
  url: string;
  checkedAt: string;
};
