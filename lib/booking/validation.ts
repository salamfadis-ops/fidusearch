import { z } from "zod";

import { CANTONS } from "../../data/cantons";

const nameSchema = (label: string) =>
  z
    .string()
    .trim()
    .min(2, `${label} doit contenir au moins 2 caractères.`)
    .max(100, `${label} doit contenir au maximum 100 caractères.`);

const phonePattern = /^\+?[0-9][0-9\s()./-]{7,20}$/;

export const diagnosticBookingSchema = z.object({
  lastName: nameSchema("Le nom"),
  firstName: nameSchema("Le prénom"),
  phone: z
    .string()
    .trim()
    .min(1, "Indiquez votre numéro de téléphone.")
    .regex(phonePattern, "Saisissez un numéro de téléphone valide.")
    .refine((value) => {
      const digitCount = value.replace(/\D/g, "").length;
      return digitCount >= 8 && digitCount <= 15;
    }, "Le numéro doit contenir entre 8 et 15 chiffres."),
  email: z
    .string()
    .trim()
    .email("Saisissez une adresse e-mail valide.")
    .max(254, "L’adresse e-mail doit contenir au maximum 254 caractères."),
  canton: z
    .string()
    .trim()
    .min(1, "Sélectionnez votre canton.")
    .refine(
      (value) => CANTONS.some((canton) => canton.label === value),
      "Sélectionnez un canton valide.",
    ),
  privacyConsent: z.boolean().refine((consent) => consent, {
    message: "Votre consentement est nécessaire pour traiter la demande.",
  }),
  marketingConsent: z.boolean(),
});

export type DiagnosticBookingValues = z.infer<typeof diagnosticBookingSchema>;
