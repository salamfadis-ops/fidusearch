import type { Prisma } from "@prisma/client";

import type { DiagnosticLeadSubmissionPayload } from "@/lib/booking/submission";

export const PRIVACY_POLICY_VERSION = "2026-07";

export type DiagnosticRequestPersistenceContext = {
  consentedAt: Date;
  marketingConsentedAt?: Date;
  privacyPolicyVersion?: string;
};

/**
 * Prépare les données attendues par Prisma sans effectuer d’écriture.
 * La date de consentement est injectée par le futur handler serveur afin de
 * conserver cette fonction déterministe et testable.
 */
export function toPrismaDiagnosticRequestData(
  submission: DiagnosticLeadSubmissionPayload,
  context: DiagnosticRequestPersistenceContext,
): Prisma.DiagnosticRequestCreateInput {
  const values = submission.contact;

  return {
    lastName: values.lastName.trim(),
    firstName: values.firstName.trim(),
    phone: values.phone.trim(),
    email: values.email.trim().toLowerCase(),
    privacyConsent: values.privacyConsent,
    privacyConsentAt: context.consentedAt,
    privacyPolicyVersion: context.privacyPolicyVersion ?? PRIVACY_POLICY_VERSION,
    marketingConsent: values.marketingConsent,
    marketingConsentAt: values.marketingConsent
      ? (context.marketingConsentedAt ?? context.consentedAt)
      : null,
    source: submission.source,
    diagnosticRulesVersion: submission.diagnostic.rulesVersion,
    canton: values.canton,
    score: submission.diagnostic.score,
    diagnosticAnswers: JSON.parse(
      JSON.stringify(submission.diagnostic.answers),
    ) as Prisma.InputJsonValue,
  };
}
