export { runDiagnostic } from "./diagnosticEngine";
export { createDiagnosticContext } from "./contextEngine";
export { recommendLegalForms } from "./legalFormEngine";
export { generateDiagnosticReport } from "./reportGenerator";
export {
  evaluateCondition,
  getApplicableRules,
  getVisibleQuestionIds,
  isQuestionVisible,
  pruneHiddenAnswers,
  selectApplicableDefinitions,
} from "./ruleEngine";
export { calculateMaturityScore } from "./scoreEngine";

export type {
  DiagnosticCondition,
  DiagnosticEngineResult,
  DiagnosticRule,
  MaturityScore,
} from "@/types/diagnostic";
export type {
  DiagnosticReport,
  ReportItem,
  ReportPriority,
  ReportPriorityLabel,
} from "@/types/report";
export type {
  InsuranceDefinition,
  KnowledgeDefinition,
  LegalFormDefinition,
  LegalFormRecommendationSet,
  ProcedureDefinition,
  VigilanceDefinition,
} from "@/types/knowledge";
