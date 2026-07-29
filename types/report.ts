import type { MaturityScore } from "./diagnostic";
import type {
  InsuranceRequirement,
  KnowledgeSource,
  LegalFormRecommendationSet,
} from "./knowledge";
import type { ProjectStage } from "./questionnaire";

export type ReportPriority = "urgent" | "important" | "optimization";
export type ReportPriorityLabel = "URGENT" | "IMPORTANT" | "OPTIMISATION";
export type ReportAlertLevel = "information" | "attention" | "important" | "urgent";

export type ReportSectionId =
  | "roadmap"
  | "procedures"
  | "documents"
  | "insurances"
  | "obligations"
  | "recommendations"
  | "alerts"
  | "nextActions";

export type ReportItemSource = {
  kind:
    | "rule"
    | "profession"
    | "system"
    | "procedure"
    | "document"
    | "insurance"
    | "vigilance"
    | "recommendation";
  reference: string;
};

export type ReportItem = {
  id: string;
  title: string;
  description: string;
  priority: ReportPriority;
  priorityLabel: ReportPriorityLabel;
  order: number;
  why: string;
  importance: string;
  riskAvoided: string;
  sourceIds: string[];
  source: ReportItemSource;
  estimatedTime?: string;
  alertLevel?: ReportAlertLevel;
};

export type InsuranceReportItem = ReportItem & {
  requirement: InsuranceRequirement;
  professions: string[];
};

export type ProjectSummary = {
  stage: ProjectStage;
  canton: string;
  activityDomain: string;
  activity: string;
  legalForm: string;
  teamSize: string;
  timeline: string;
};

export type ReportAnalysis = {
  strengths: string[];
  attentionPoints: string[];
  assumptions: string[];
};

export type ReportSection = {
  id: ReportSectionId;
  title: string;
  items: ReportItem[];
};

export type DiagnosticReport = {
  schemaVersion: "2.0";
  rulesVersion: string;
  summary: ProjectSummary;
  score: MaturityScore;
  legalFormRecommendations: LegalFormRecommendationSet;
  analysis: ReportAnalysis;
  roadmap: ReportItem[];
  procedures: ReportItem[];
  documents: ReportItem[];
  insurances: InsuranceReportItem[];
  obligations: ReportItem[];
  recommendations: ReportItem[];
  alerts: ReportItem[];
  nextActions: ReportItem[];
  sections: ReportSection[];
  sources: KnowledgeSource[];
  disclaimer: string;
};
