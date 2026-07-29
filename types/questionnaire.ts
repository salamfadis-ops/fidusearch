export const QUESTION_IDS = [
  "stage",
  "canton",
  "activityDomain",
  "legalForm",
  "activity",
  "plansEmployees",
  "salesScope",
  "permitsStatus",
  "employmentStatus",
  "keepEmployment",
  "teamSize",
  "services",
  "timeline",
  "contact",
] as const;

export type QuestionId = (typeof QUESTION_IDS)[number];

export type ProjectStage = "idea" | "ready" | "active";

export type ActivityDomain = "artisan" | "commerce" | "regulated" | "services" | "other";

export type EmploymentStatus = "salaried" | "independent" | "other";

export type ContactAnswer = {
  firstName: string;
  email: string;
};

export type QuestionnaireAnswers = {
  stage?: ProjectStage;
  canton?: string;
  activityDomain?: ActivityDomain;
  legalForm?: string;
  activity?: string;
  plansEmployees?: string;
  salesScope?: string;
  permitsStatus?: string;
  employmentStatus?: EmploymentStatus;
  keepEmployment?: string;
  teamSize?: string;
  services?: string[];
  timeline?: string;
  contact?: ContactAnswer;
};

export type CompletedQuestionnaireAnswers = {
  stage: ProjectStage;
  canton: string;
  activityDomain: ActivityDomain;
  legalForm: string;
  activity: string;
  plansEmployees?: string;
  salesScope?: string;
  permitsStatus?: string;
  employmentStatus: EmploymentStatus;
  keepEmployment?: string;
  teamSize: string;
  services: string[];
  timeline: string;
  contact: ContactAnswer;
};

export type QuestionOption = {
  value: string;
  label: string;
  description?: string;
  badge?: string;
};

type QuestionBase = {
  id: QuestionId;
  eyebrow: string;
  title: string;
  description: string;
};

export type SingleChoiceQuestion = QuestionBase & {
  type: "single";
  options: QuestionOption[];
  autoAdvance: true;
};

export type MultiChoiceQuestion = QuestionBase & {
  type: "multi";
  options: QuestionOption[];
};

export type SelectQuestion = QuestionBase & {
  type: "select";
  options: QuestionOption[];
  placeholder: string;
};

export type TextQuestion = QuestionBase & {
  type: "textarea";
  placeholder: string;
  hint: string;
  maxLength: number;
};

export type ContactQuestion = QuestionBase & {
  type: "contact";
  unlockBenefits: readonly string[];
  firstNameLabel: string;
  firstNamePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  privacyNote: string;
};

export type QuestionnaireQuestion =
  | SingleChoiceQuestion
  | MultiChoiceQuestion
  | SelectQuestion
  | TextQuestion
  | ContactQuestion;
