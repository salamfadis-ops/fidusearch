import type { CompletedQuestionnaireAnswers } from "@/types/questionnaire";
import type { ReportAlertLevel, ReportItem } from "@/types/report";

const STAGE_LABELS: Record<CompletedQuestionnaireAnswers["stage"], string> = {
  idea: "Explorer et structurer l’idée",
  ready: "Créer et lancer l’entreprise",
  active: "Faire évoluer l’entreprise",
};

const DOMAIN_LABELS: Record<CompletedQuestionnaireAnswers["activityDomain"], string> = {
  artisan: "Artisanat",
  commerce: "Commerce",
  regulated: "Activité potentiellement réglementée",
  services: "Services",
  other: "Autre activité",
};

const LEGAL_FORM_LABELS: Record<string, string> = {
  individual: "Entreprise individuelle",
  sarl: "Sàrl",
  sa: "SA",
  association: "Association",
  undecided: "À déterminer",
  other: "Autre forme",
};

const TIMELINE_LABELS: Record<string, string> = {
  "0-30-days": "Dans les 30 jours",
  "1-month": "Dans le mois",
  "1-3-months": "Dans 1 à 3 mois",
  "3-6-months": "Dans 3 à 6 mois",
  now: "Dès que possible",
  exploring: "En phase de préparation",
};

export function getStageLabel(stage: CompletedQuestionnaireAnswers["stage"]) {
  return STAGE_LABELS[stage];
}

export function getActivityDomainLabel(
  domain: CompletedQuestionnaireAnswers["activityDomain"],
) {
  return DOMAIN_LABELS[domain];
}

export function getLegalFormLabel(value: string) {
  return LEGAL_FORM_LABELS[value] ?? value;
}

export function getTimelineLabel(value: string) {
  return TIMELINE_LABELS[value] ?? value;
}

export function getAlertLevel(item: ReportItem): ReportAlertLevel {
  return (
    item.alertLevel ??
    (item.priority === "urgent"
      ? "urgent"
      : item.priority === "important"
        ? "important"
        : "information")
  );
}
