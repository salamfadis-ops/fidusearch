import assert from "node:assert/strict";
import { test } from "node:test";

import type { CompletedQuestionnaireAnswers } from "../../types/questionnaire";
import type { ReportPrintPalette } from "../result/actions";
import { buildDiagnosticReportHtml } from "../result/actions";
import { runDiagnostic } from "../diagnostic/diagnosticEngine";
import { toPrismaDiagnosticRequestData } from "./prisma-mapper";
import { createDiagnosticLeadSubmission } from "./submission";
import { diagnosticBookingSchema } from "./validation";

const answers: CompletedQuestionnaireAnswers = {
  stage: "ready",
  canton: "Genève",
  activityDomain: "services",
  legalForm: "undecided",
  activity:
    "Une activité de conseil clairement définie pour accompagner des PME suisses.",
  employmentStatus: "independent",
  teamSize: "1",
  services: ["accounting", "tax"],
  timeline: "1-3-months",
  contact: { firstName: "Alice", email: "alice@example.ch" },
};

const engineResult = runDiagnostic(answers);
const session = {
  answers,
  analysis: engineResult.analysis,
  report: engineResult.report,
};

const validValues = {
  firstName: " Alice ",
  lastName: " Dupont ",
  email: " ALICE@EXAMPLE.CH ",
  phone: " +41 79 123 45 67 ",
  canton: "Genève",
  privacyConsent: true,
  marketingConsent: false,
};

const printPalette: ReportPrintPalette = {
  background: "Canvas",
  foreground: "CanvasText",
  surface: "Canvas",
  surfaceSubtle: "Canvas",
  muted: "Canvas",
  mutedForeground: "CanvasText",
  border: "CanvasText",
  primary: "CanvasText",
  primaryHover: "CanvasText",
  primaryForeground: "Canvas",
  brandSoft: "Canvas",
  warning: "CanvasText",
  warningSoft: "Canvas",
  danger: "CanvasText",
  dangerSoft: "Canvas",
};

test("valide tous les champs obligatoires sans exiger le marketing", () => {
  const result = diagnosticBookingSchema.safeParse(validValues);
  assert.equal(result.success, true);
  if (result.success) assert.equal(result.data.marketingConsent, false);
});

test("refuse un consentement nécessaire absent", () => {
  const result = diagnosticBookingSchema.safeParse({
    ...validValues,
    privacyConsent: false,
  });

  assert.equal(result.success, false);
  if (!result.success) {
    assert(result.error.issues.some((issue) => issue.path[0] === "privacyConsent"));
  }
});

test("refuse un canton inconnu", () => {
  const result = diagnosticBookingSchema.safeParse({
    ...validValues,
    canton: "Canton inconnu",
  });
  assert.equal(result.success, false);
});

test("transmet et prépare correctement le lead pour Prisma", () => {
  const parsed = diagnosticBookingSchema.parse(validValues);
  const submittedAt = new Date("2026-07-28T10:00:00.000Z");
  const submission = createDiagnosticLeadSubmission(parsed, session, submittedAt);
  const prismaData = toPrismaDiagnosticRequestData(submission, {
    consentedAt: submittedAt,
  });

  assert.equal(submission.contact.firstName, "Alice");
  assert.equal(submission.contact.lastName, "Dupont");
  assert.equal(submission.contact.phone, "+41 79 123 45 67");
  assert.equal(submission.contact.email, "alice@example.ch");
  assert.equal(submission.contact.canton, "Genève");
  assert.equal(submission.contact.marketingConsent, false);
  assert.equal(submission.diagnostic.answers.activity, answers.activity);
  assert.equal(prismaData.firstName, "Alice");
  assert.equal(prismaData.lastName, "Dupont");
  assert.equal(prismaData.phone, "+41 79 123 45 67");
  assert.equal(prismaData.canton, "Genève");
  assert.equal(prismaData.marketingConsent, false);
  assert.equal(prismaData.marketingConsentAt, null);
  assert.deepEqual(prismaData.diagnosticAnswers, answers);
});

test("génère un document A4 complet sans modifier le contenu métier", () => {
  const contact = diagnosticBookingSchema.parse(validValues);
  const html = buildDiagnosticReportHtml(session, contact, {
    generatedAt: new Date("2026-07-28T10:00:00.000Z"),
    palette: printPalette,
  });

  assert.match(html, /size: A4/);
  assert.match(html, /Votre feuille de route personnalisée/);
  assert.match(html, /Alice Dupont/);
  assert.match(html, /Timeline des démarches/);
  assert.match(html, /Checklist des documents/);
  assert.match(html, /Points de vigilance/);
  assert.match(html, /Page[\s\S]*counter\(page\)/);
  assert.match(
    html,
    /Ce rapport est fourni à titre informatif et ne remplace pas un conseil juridique, fiscal ou fiduciaire personnalisé\./,
  );
  assert(html.includes(session.report.roadmap[0]?.title ?? ""));
});
