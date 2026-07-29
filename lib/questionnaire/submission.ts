import { questionnaireSchema } from "@/lib/questionnaire/validation";
import { pruneHiddenAnswers } from "@/lib/diagnostic/ruleEngine";
import type {
  CompletedQuestionnaireAnswers,
  QuestionnaireAnswers,
} from "@/types/questionnaire";

export const QUESTIONNAIRE_VERSION = "2.0" as const;

export type DiagnosticSubmissionPayload = {
  questionnaireVersion: typeof QUESTIONNAIRE_VERSION;
  source: "fidusearch-diagnostic";
  createdAt: string;
  answers: CompletedQuestionnaireAnswers;
};

export type DiagnosticSubmissionResult = {
  submissionId: string;
};

export interface QuestionnaireApiClient {
  submit(payload: DiagnosticSubmissionPayload): Promise<DiagnosticSubmissionResult>;
}

export type QuestionnaireSubmitHandler = (
  payload: DiagnosticSubmissionPayload,
) => void | Promise<void>;

export function createDiagnosticSubmission(
  answers: QuestionnaireAnswers,
): DiagnosticSubmissionPayload {
  const validatedAnswers = questionnaireSchema.parse(
    pruneHiddenAnswers(answers),
  ) as CompletedQuestionnaireAnswers;

  return {
    questionnaireVersion: QUESTIONNAIRE_VERSION,
    source: "fidusearch-diagnostic",
    createdAt: new Date().toISOString(),
    answers: validatedAnswers,
  };
}
