import type { QuestionnaireAnalysis } from "./analysis";
import type {
  ActivityDomain,
  CompletedQuestionnaireAnswers,
  QuestionId,
  QuestionnaireAnswers,
} from "./questionnaire";
import type { DiagnosticReport } from "./report";

export type ConditionOperator =
  | "equals"
  | "notEquals"
  | "in"
  | "notIn"
  | "includes"
  | "minLength"
  | "minCount"
  | "isAnswered";

export type DiagnosticFactId =
  | "isCreation"
  | "isExistingBusiness"
  | "hasEmployees"
  | "hasMultiplePeople"
  | "hasInternationalSales"
  | "isRegulated"
  | "needsPermitResolution"
  | "isSalariedTransition"
  | "hasPhysicalAssets"
  | "hasDigitalExposure"
  | "needsIncomeProtection"
  | "primaryLegalForm"
  | "recommendedLegalForms"
  | "isCapitalCompany"
  | "isAssociation"
  | "needsCapitalDeposit"
  | "needsArticles"
  | "needsAvsRegistration"
  | "needsEmployerRegistration"
  | "needsCommercialRegister"
  | "needsCommercialRegisterAssessment"
  | "needsVatAssessment"
  | "needsBookkeepingSetup";

export type DiagnosticField = QuestionId | DiagnosticFactId;

export type AnswerCondition = {
  field: DiagnosticField;
  operator: ConditionOperator;
  value?: string | number | readonly string[] | boolean;
};

export type DiagnosticCondition =
  | AnswerCondition
  | { all: readonly DiagnosticCondition[] }
  | { any: readonly DiagnosticCondition[] }
  | { not: DiagnosticCondition };

export type MaturityLevel =
  "to-structure" | "in-preparation" | "well-prepared" | "launch-ready";

export type MaturityScoreComponent = {
  id: string;
  label: string;
  points: number;
  maximum: number;
  explanation: string;
};

export type MaturityScore = {
  score: number;
  maximum: 100;
  level: MaturityLevel;
  label: string;
  explanation: string;
  components: MaturityScoreComponent[];
};

export type KnowledgeItem = {
  id: string;
  title: string;
  description: string;
};

export type ProfessionProfile = {
  id: string;
  label: string;
  category: ActivityDomain;
  dataStatus: "verified";
  riskTags: readonly (
    | "physical-assets"
    | "professional-liability"
    | "digital"
    | "international"
    | "regulated"
    | "employer"
  )[];
  preferredLegalForms: readonly ("individual" | "sarl" | "sa" | "association")[];
};

export type DiagnosticRuleOutput = {
  section:
    | "roadmap"
    | "procedures"
    | "documents"
    | "obligations"
    | "recommendations"
    | "alerts"
    | "nextActions";
  priority: "urgent" | "important" | "optimization";
  title: string;
  description: string;
};

export type DiagnosticFacts = {
  isCreation: boolean;
  isExistingBusiness: boolean;
  hasEmployees: boolean;
  hasMultiplePeople: boolean;
  hasInternationalSales: boolean;
  isRegulated: boolean;
  needsPermitResolution: boolean;
  isSalariedTransition: boolean;
  hasPhysicalAssets: boolean;
  hasDigitalExposure: boolean;
  needsIncomeProtection: boolean;
  primaryLegalForm: string;
  recommendedLegalForms: readonly string[];
  isCapitalCompany: boolean;
  isAssociation: boolean;
  needsCapitalDeposit: boolean;
  needsArticles: boolean;
  needsAvsRegistration: boolean;
  needsEmployerRegistration: boolean;
  needsCommercialRegister: boolean;
  needsCommercialRegisterAssessment: boolean;
  needsVatAssessment: boolean;
  needsBookkeepingSetup: boolean;
};

export type DiagnosticRuleValues = DiagnosticAnswers & Partial<DiagnosticFacts>;

export type DiagnosticRule = {
  id: string;
  version: string;
  enabled: boolean;
  condition: DiagnosticCondition;
  outputs: readonly DiagnosticRuleOutput[];
};

export type DiagnosticEngineResult = {
  report: DiagnosticReport;
  analysis: QuestionnaireAnalysis;
};

export type DiagnosticAnswers = Readonly<QuestionnaireAnswers>;

export type DiagnosticSession = {
  answers: CompletedQuestionnaireAnswers;
  analysis: QuestionnaireAnalysis;
  report: DiagnosticReport;
};
