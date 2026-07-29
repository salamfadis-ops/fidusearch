import type { DiagnosticBookingValues } from "@/lib/booking/validation";
import type { DiagnosticSession } from "@/types/diagnostic";

export const LEAD_SUBMISSION_VERSION = "1.0" as const;

export type DiagnosticLeadSubmissionPayload = {
  version: typeof LEAD_SUBMISSION_VERSION;
  source: "diagnostic-result";
  createdAt: string;
  contact: DiagnosticBookingValues;
  diagnostic: {
    answers: DiagnosticSession["answers"];
    report: DiagnosticSession["report"];
    rulesVersion: string;
    score: number;
  };
};

export type DiagnosticLeadSubmitHandler = (
  payload: DiagnosticLeadSubmissionPayload,
) => void | Promise<void>;

export function createDiagnosticLeadSubmission(
  values: DiagnosticBookingValues,
  session: DiagnosticSession,
  createdAt = new Date(),
): DiagnosticLeadSubmissionPayload {
  return {
    version: LEAD_SUBMISSION_VERSION,
    source: "diagnostic-result",
    createdAt: createdAt.toISOString(),
    contact: {
      ...values,
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      canton: values.canton.trim(),
    },
    diagnostic: {
      answers: session.answers,
      report: session.report,
      rulesVersion: session.report.rulesVersion,
      score: session.report.score.score,
    },
  };
}
