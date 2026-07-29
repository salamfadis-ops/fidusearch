import { z } from "zod";

import { getVisibleQuestionIds } from "@/lib/diagnostic/ruleEngine";
import type { QuestionId } from "@/types/questionnaire";

const requiredChoiceMessage = "Choisissez une réponse pour continuer.";
const requiredServicesMessage = "Sélectionnez au moins un besoin pour continuer.";

const requiredChoice = z
  .string({ message: requiredChoiceMessage })
  .trim()
  .min(1, requiredChoiceMessage);

const questionnaireObjectSchema = z.object({
  stage: z.enum(["idea", "ready", "active"], {
    message: "Choisissez l’option qui décrit le mieux votre situation.",
  }),
  canton: requiredChoice,
  activityDomain: z.enum(["artisan", "commerce", "regulated", "services", "other"], {
    message: "Choisissez le domaine qui décrit le mieux votre activité.",
  }),
  legalForm: requiredChoice,
  activity: z
    .string({
      message: "Ajoutez quelques mots pour nous aider à comprendre votre activité.",
    })
    .trim()
    .min(12, "Ajoutez quelques mots pour nous aider à comprendre votre activité.")
    .max(500, "Votre description doit contenir au maximum 500 caractères."),
  plansEmployees: requiredChoice.optional(),
  salesScope: requiredChoice.optional(),
  permitsStatus: requiredChoice.optional(),
  employmentStatus: z.enum(["salaried", "independent", "other"], {
    message: "Précisez votre situation professionnelle actuelle.",
  }),
  keepEmployment: requiredChoice.optional(),
  teamSize: requiredChoice,
  services: z
    .array(z.string(), { message: requiredServicesMessage })
    .min(1, requiredServicesMessage),
  timeline: requiredChoice,
  contact: z.object(
    {
      firstName: z
        .string({ message: "Indiquez votre prénom." })
        .trim()
        .min(2, "Indiquez votre prénom.")
        .max(80, "Votre prénom est trop long."),
      email: z
        .string({ message: "Saisissez une adresse e-mail valide." })
        .trim()
        .email("Saisissez une adresse e-mail valide.")
        .max(254, "Votre adresse e-mail est trop longue."),
    },
    { message: "Indiquez votre prénom et votre adresse e-mail pour continuer." },
  ),
});

const conditionalQuestionIds = [
  "plansEmployees",
  "salesScope",
  "permitsStatus",
  "keepEmployment",
] as const satisfies readonly QuestionId[];

const stepSchemas: Record<QuestionId, z.ZodType> = {
  stage: questionnaireObjectSchema.shape.stage,
  canton: questionnaireObjectSchema.shape.canton,
  activityDomain: questionnaireObjectSchema.shape.activityDomain,
  legalForm: questionnaireObjectSchema.shape.legalForm,
  activity: questionnaireObjectSchema.shape.activity,
  plansEmployees: requiredChoice,
  salesScope: requiredChoice,
  permitsStatus: requiredChoice,
  employmentStatus: questionnaireObjectSchema.shape.employmentStatus,
  keepEmployment: requiredChoice,
  teamSize: questionnaireObjectSchema.shape.teamSize,
  services: questionnaireObjectSchema.shape.services,
  timeline: questionnaireObjectSchema.shape.timeline,
  contact: questionnaireObjectSchema.shape.contact,
};

export const questionnaireSchema = questionnaireObjectSchema.superRefine(
  (answers, context) => {
    const visibleIds = new Set(getVisibleQuestionIds(answers));

    for (const id of conditionalQuestionIds) {
      if (!visibleIds.has(id)) continue;

      const result = stepSchemas[id].safeParse(answers[id]);
      if (!result.success) {
        context.addIssue({
          code: "custom",
          path: [id],
          message: result.error.issues[0]?.message ?? requiredChoiceMessage,
        });
      }
    }
  },
);

export type ValidationResult = { success: true } | { success: false; message: string };

export function validateQuestion(id: QuestionId, value: unknown): ValidationResult {
  const result = stepSchemas[id].safeParse(value);

  if (result.success) {
    return { success: true };
  }

  return {
    success: false,
    message:
      result.error.issues[0]?.message ?? "Vérifiez votre réponse avant de continuer.",
  };
}
