import type { QuestionId } from "@/types/questionnaire";

export const DIAGNOSTIC_PHASES = [
  { id: "goal", label: "Votre objectif" },
  { id: "activity", label: "Votre activité" },
  { id: "project", label: "Votre projet" },
  { id: "situation", label: "Votre situation" },
  { id: "launch", label: "Votre lancement" },
  { id: "analysis", label: "Analyse" },
] as const;

export const ANALYSIS_STEPS = [
  "Vérification des obligations",
  "Construction de votre feuille de route",
  "Analyse des démarches",
  "Préparation des recommandations",
  "Génération du rapport personnalisé",
] as const;

const QUESTION_PHASES: Record<QuestionId, number> = {
  stage: 0,
  canton: 1,
  activityDomain: 1,
  legalForm: 1,
  activity: 1,
  plansEmployees: 2,
  salesScope: 2,
  permitsStatus: 2,
  employmentStatus: 3,
  keepEmployment: 3,
  teamSize: 3,
  services: 3,
  timeline: 4,
  contact: 4,
};

const DOMAIN_FEEDBACK: Record<string, string> = {
  artisan: "Nous avons identifié les recommandations propres aux activités artisanales.",
  commerce: "Nous adaptons l’analyse aux enjeux de vente, de marge et de TVA.",
  regulated: "Nous vérifions désormais les obligations liées aux activités réglementées.",
  services: "Nous personnalisons la feuille de route pour une activité de services.",
  other: "Votre description nous permettra d’affiner les recommandations.",
};

const QUESTION_FEEDBACK: Partial<Record<QuestionId, string>> = {
  stage: "Nous adaptons désormais votre feuille de route à votre objectif.",
  canton: "Le contexte cantonal est pris en compte dans votre rapport.",
  legalForm: "La comparaison des structures juridiques devient plus précise.",
  plansEmployees: "Les démarches et assurances employeur sont maintenant ajustées.",
  salesScope: "Le périmètre de vente affine les vérifications fiscales.",
  permitsStatus: "Le statut des autorisations est intégré à la priorisation.",
  employmentStatus: "Votre scénario de transition est pris en compte.",
  keepEmployment: "Le calendrier tiendra compte de votre situation salariée.",
  services: "Vos besoins d’accompagnement structurent les prochaines actions.",
  timeline: "Votre rapport devient plus précis.",
};

export function getDiagnosticPhaseIndex(questionId: QuestionId) {
  return QUESTION_PHASES[questionId];
}

export function getAnswerFeedback(questionId: QuestionId, value: unknown) {
  if (questionId === "activityDomain" && typeof value === "string") {
    return DOMAIN_FEEDBACK[value] ?? QUESTION_FEEDBACK[questionId] ?? null;
  }

  return QUESTION_FEEDBACK[questionId] ?? null;
}
