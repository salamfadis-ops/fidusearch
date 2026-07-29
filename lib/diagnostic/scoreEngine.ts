import { MATURITY_LEVELS, SCORE_POINTS, SCORE_WEIGHTS } from "../../data/rules";
import type {
  DiagnosticAnswers,
  MaturityScore,
  MaturityScoreComponent,
} from "../../types/diagnostic";

function component(
  id: string,
  label: string,
  points: number,
  maximum: number,
  explanation: string,
): MaturityScoreComponent {
  return { id, label, points, maximum, explanation };
}

function projectStageComponent(answers: DiagnosticAnswers) {
  const points = answers.stage ? SCORE_POINTS.projectStage[answers.stage] : 0;
  return component(
    "project-stage",
    "Maturité du projet",
    points,
    SCORE_WEIGHTS.projectStage,
    answers.stage
      ? "Le stade déclaré mesure la proximité opérationnelle du projet."
      : "Le stade du projet reste à préciser.",
  );
}

function legalClarityComponent(answers: DiagnosticAnswers) {
  const points = !answers.legalForm
    ? 0
    : answers.legalForm === "undecided"
      ? SCORE_POINTS.legalClarity.undecided
      : answers.legalForm === "other"
        ? SCORE_POINTS.legalClarity.other
        : SCORE_POINTS.legalClarity.defined;

  return component(
    "legal-clarity",
    "Clarté juridique",
    points,
    SCORE_WEIGHTS.legalClarity,
    points === SCORE_WEIGHTS.legalClarity
      ? "Une forme juridique est déjà identifiée."
      : "La structure juridique doit encore être comparée ou qualifiée.",
  );
}

function activityDefinitionComponent(answers: DiagnosticAnswers) {
  const length = answers.activity?.trim().length ?? 0;
  const hasDomain = Boolean(answers.activityDomain);
  let points = 0;

  if (hasDomain && length >= SCORE_POINTS.activityDefinition.comprehensiveLength) {
    points = SCORE_POINTS.activityDefinition.comprehensive;
  } else if (hasDomain && length >= SCORE_POINTS.activityDefinition.detailedLength) {
    points = SCORE_POINTS.activityDefinition.detailed;
  } else if (hasDomain && length >= SCORE_POINTS.activityDefinition.minimumLength) {
    points = SCORE_POINTS.activityDefinition.minimum;
  }

  return component(
    "activity-definition",
    "Définition de l’activité",
    points,
    SCORE_WEIGHTS.activityDefinition,
    points >= SCORE_POINTS.activityDefinition.detailed
      ? "Le domaine et la description donnent un cadre exploitable."
      : "Le positionnement, les clients ou le modèle de revenus peuvent être précisés.",
  );
}

function timelineComponent(answers: DiagnosticAnswers) {
  const pointsByTimeline = SCORE_POINTS.timeline as Record<string, number>;
  const points = answers.timeline ? (pointsByTimeline[answers.timeline] ?? 0) : 0;

  return component(
    "timeline",
    "Calendrier de lancement",
    points,
    SCORE_WEIGHTS.timeline,
    points >= 7
      ? "Un horizon de décision suffisamment précis est défini."
      : "Le calendrier reste exploratoire et doit être transformé en jalons.",
  );
}

function needsDefinitionComponent(answers: DiagnosticAnswers) {
  const count = new Set(answers.services ?? []).size;
  const points =
    count >= 4
      ? SCORE_POINTS.needsDefinition.fourOrMore
      : count === 3
        ? SCORE_POINTS.needsDefinition.three
        : count === 2
          ? SCORE_POINTS.needsDefinition.two
          : count === 1
            ? SCORE_POINTS.needsDefinition.one
            : 0;

  return component(
    "needs-definition",
    "Précision des besoins",
    points,
    SCORE_WEIGHTS.needsDefinition,
    count >= 2
      ? "Plusieurs besoins d’accompagnement sont identifiés."
      : "Les besoins d’accompagnement peuvent encore être détaillés.",
  );
}

function operatingReadinessComponent(answers: DiagnosticAnswers) {
  const teamPoints = answers.stage
    ? SCORE_POINTS.operatingReadiness.teamByStage[answers.stage]
    : 0;
  const employmentPoints = !answers.employmentStatus
    ? 0
    : answers.employmentStatus === "independent"
      ? SCORE_POINTS.operatingReadiness.employment.independent
      : answers.employmentStatus === "salaried"
        ? answers.keepEmployment === "no"
          ? SCORE_POINTS.operatingReadiness.employment.transitionPlanned
          : answers.keepEmployment === "yes"
            ? SCORE_POINTS.operatingReadiness.employment.concurrent
            : SCORE_POINTS.operatingReadiness.employment.undecided
        : SCORE_POINTS.operatingReadiness.employment.other;
  const domainPoints = !answers.activityDomain
    ? 0
    : answers.activityDomain === "artisan"
      ? answers.plansEmployees === "no"
        ? SCORE_POINTS.operatingReadiness.domain.ready
        : answers.plansEmployees === "later"
          ? SCORE_POINTS.operatingReadiness.domain.intermediate
          : answers.plansEmployees
            ? SCORE_POINTS.operatingReadiness.domain.intermediate
            : SCORE_POINTS.operatingReadiness.domain.early
      : answers.activityDomain === "commerce"
        ? answers.salesScope === "switzerland"
          ? SCORE_POINTS.operatingReadiness.domain.ready
          : answers.salesScope === "international"
            ? SCORE_POINTS.operatingReadiness.domain.intermediate
            : SCORE_POINTS.operatingReadiness.domain.unknown
        : answers.activityDomain === "regulated"
          ? answers.permitsStatus === "obtained"
            ? SCORE_POINTS.operatingReadiness.domain.ready
            : answers.permitsStatus === "in-progress"
              ? SCORE_POINTS.operatingReadiness.domain.intermediate
              : SCORE_POINTS.operatingReadiness.domain.early
          : answers.activityDomain === "services"
            ? SCORE_POINTS.operatingReadiness.domain.ready
            : SCORE_POINTS.operatingReadiness.domain.unknown;
  const points = teamPoints + employmentPoints + domainPoints;

  return component(
    "operating-readiness",
    "Préparation opérationnelle",
    points,
    SCORE_WEIGHTS.operatingReadiness,
    points === SCORE_WEIGHTS.operatingReadiness
      ? "L’équipe, la situation professionnelle et le scénario sectoriel sont renseignés."
      : "Certaines conditions opérationnelles du lancement restent à préciser.",
  );
}

function riskReadinessComponent(answers: DiagnosticAnswers) {
  let points = answers.activityDomain ? SCORE_WEIGHTS.riskReadiness : 0;
  let explanation = "Aucun signal sectoriel bloquant n’est identifié par les réponses.";

  if (answers.activityDomain === "regulated") {
    points =
      answers.permitsStatus === "obtained"
        ? SCORE_POINTS.permits.obtained
        : answers.permitsStatus === "in-progress"
          ? SCORE_POINTS.permits.inProgress
          : answers.permitsStatus
            ? SCORE_POINTS.permits.notObtained
            : 0;
    explanation =
      answers.permitsStatus === "obtained"
        ? "Les autorisations sont déclarées comme obtenues, sous réserve de vérification."
        : "Le statut des autorisations réduit la préparation au lancement.";
  } else if (answers.activityDomain === "commerce" && !answers.salesScope) {
    points = 0;
    explanation = "Le périmètre géographique des ventes reste à préciser.";
  } else if (answers.activityDomain === "commerce") {
    points =
      SCORE_POINTS.riskReadiness.commerce[
        answers.salesScope as keyof typeof SCORE_POINTS.riskReadiness.commerce
      ] ?? 0;
    explanation =
      answers.salesScope === "international"
        ? "Les flux internationaux ajoutent des vérifications avant le lancement."
        : "Le périmètre des ventes est identifié.";
  } else if (answers.activityDomain === "artisan") {
    points =
      answers.plansEmployees === "no"
        ? SCORE_POINTS.riskReadiness.artisan.noEmployees
        : answers.plansEmployees === "later"
          ? SCORE_POINTS.riskReadiness.artisan.employeesLater
          : answers.plansEmployees === "yes"
            ? SCORE_POINTS.riskReadiness.artisan.employeesPlanned
            : 0;
    explanation =
      answers.plansEmployees === "yes"
        ? "Le projet doit intégrer les responsabilités liées aux futurs engagements."
        : "Le scénario d’engagement est identifié.";
  } else if (answers.activityDomain === "other") {
    points = SCORE_POINTS.riskReadiness.otherDomain;
    explanation = "Le domaine doit être qualifié avant une analyse sectorielle complète.";
  }

  if (answers.employmentStatus === "salaried" && answers.keepEmployment === "yes") {
    points = Math.min(points, SCORE_POINTS.riskReadiness.concurrentEmployment);
    explanation = "Le cumul avec un emploi salarié doit être cadré avant le lancement.";
  }

  return component(
    "risk-readiness",
    "Maîtrise des points de vigilance",
    points,
    SCORE_WEIGHTS.riskReadiness,
    explanation,
  );
}

export function calculateMaturityScore(answers: DiagnosticAnswers): MaturityScore {
  const components = [
    projectStageComponent(answers),
    legalClarityComponent(answers),
    activityDefinitionComponent(answers),
    timelineComponent(answers),
    needsDefinitionComponent(answers),
    operatingReadinessComponent(answers),
    riskReadinessComponent(answers),
  ];
  const score = components.reduce((total, item) => total + item.points, 0);
  const level =
    MATURITY_LEVELS.find((item) => score <= item.maximum) ??
    MATURITY_LEVELS[MATURITY_LEVELS.length - 1];
  const weakest = [...components].sort(
    (left, right) => left.points / left.maximum - right.points / right.maximum,
  )[0];

  if (!level || !weakest) {
    throw new Error("La configuration du score de maturité est incomplète.");
  }

  return {
    score,
    maximum: 100,
    level: level.level,
    label: level.label,
    explanation: `${level.label} : ${weakest.label.toLowerCase()} constitue le principal axe à consolider.`,
    components,
  };
}
