import { LEGAL_FORMS } from "../../data/legalForms";
import type { DiagnosticAnswers, DiagnosticRuleValues } from "../../types/diagnostic";
import type {
  LegalFormCandidate,
  LegalFormRecommendationSet,
} from "../../types/knowledge";

import { evaluateCondition } from "./ruleEngine";

function scoreLegalForm(
  definition: (typeof LEGAL_FORMS)[number],
  values: DiagnosticRuleValues,
): LegalFormCandidate {
  const matchedRules = definition.recommendationRules.filter((rule) =>
    evaluateCondition(rule.condition, values),
  );
  const score = Math.max(
    0,
    matchedRules.reduce((total, rule) => total + rule.points, 0),
  );

  return {
    code: definition.id,
    label: definition.label,
    score,
    rank: 0,
    reasons: matchedRules.filter((rule) => rule.points > 0).map((rule) => rule.reason),
    caveats: [...definition.disadvantages].slice(0, 2),
  };
}

export function recommendLegalForms(
  answers: DiagnosticAnswers,
  facts: DiagnosticRuleValues = answers,
): LegalFormRecommendationSet {
  const candidates = LEGAL_FORMS.map((definition) =>
    scoreLegalForm(definition, { ...answers, ...facts }),
  )
    .sort(
      (left, right) =>
        right.score - left.score || left.label.localeCompare(right.label, "fr-CH"),
    )
    .map((candidate, index) => ({ ...candidate, rank: index + 1 }));
  const primary = candidates[0];

  if (!primary) {
    throw new Error("Aucune forme juridique n’est configurée.");
  }

  const alternatives = candidates
    .filter(
      (candidate) =>
        candidate.code !== primary.code &&
        candidate.score > 0 &&
        primary.score - candidate.score <= 8,
    )
    .slice(0, 2);

  return {
    primary,
    alternatives,
    considered: candidates,
    explanation:
      alternatives.length > 0
        ? `${primary.label} ressort en premier, avec ${alternatives.map((item) => item.label).join(" et ")} à comparer avant décision.`
        : `${primary.label} ressort nettement des signaux disponibles dans le questionnaire.`,
  };
}
