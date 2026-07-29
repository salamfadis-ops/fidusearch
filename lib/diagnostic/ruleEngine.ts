import { QUESTION_VISIBILITY_RULES, REPORT_RULES } from "../../data/rules";
import type {
  AnswerCondition,
  DiagnosticAnswers,
  DiagnosticCondition,
  DiagnosticRule,
  DiagnosticRuleValues,
} from "../../types/diagnostic";
import {
  QUESTION_IDS,
  type QuestionId,
  type QuestionnaireAnswers,
} from "../../types/questionnaire";

function isAnswered(value: unknown) {
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (value && typeof value === "object") {
    return Object.values(value).every(isAnswered);
  }
  return value !== undefined && value !== null;
}

function evaluateAnswerCondition(
  condition: AnswerCondition,
  values: DiagnosticRuleValues,
) {
  const answer = values[condition.field];

  switch (condition.operator) {
    case "equals":
      return answer === condition.value;
    case "notEquals":
      return isAnswered(answer) && answer !== condition.value;
    case "in":
      return Array.isArray(condition.value) && condition.value.includes(String(answer));
    case "notIn":
      return (
        isAnswered(answer) &&
        Array.isArray(condition.value) &&
        !condition.value.includes(String(answer))
      );
    case "includes":
      return Array.isArray(answer) && answer.includes(String(condition.value));
    case "minLength":
      return (
        typeof answer === "string" &&
        typeof condition.value === "number" &&
        answer.trim().length >= condition.value
      );
    case "minCount":
      return (
        Array.isArray(answer) &&
        typeof condition.value === "number" &&
        answer.length >= condition.value
      );
    case "isAnswered":
      return isAnswered(answer) === (condition.value ?? true);
  }
}

export function evaluateCondition(
  condition: DiagnosticCondition,
  values: DiagnosticRuleValues,
): boolean {
  if ("all" in condition) {
    return condition.all.every((item) => evaluateCondition(item, values));
  }

  if ("any" in condition) {
    return condition.any.some((item) => evaluateCondition(item, values));
  }

  if ("not" in condition) {
    return !evaluateCondition(condition.not, values);
  }

  return evaluateAnswerCondition(condition, values);
}

export function isQuestionVisible(id: QuestionId, answers: DiagnosticAnswers) {
  const condition = QUESTION_VISIBILITY_RULES[id];
  return condition ? evaluateCondition(condition, answers) : true;
}

export function getVisibleQuestionIds(answers: DiagnosticAnswers): QuestionId[] {
  return QUESTION_IDS.filter((id) => isQuestionVisible(id, answers));
}

export function pruneHiddenAnswers(answers: QuestionnaireAnswers): QuestionnaireAnswers {
  const nextAnswers = { ...answers };

  for (let pass = 0; pass < QUESTION_IDS.length; pass += 1) {
    const visibleIds = new Set(getVisibleQuestionIds(nextAnswers));
    let changed = false;

    for (const id of QUESTION_IDS) {
      if (!visibleIds.has(id) && nextAnswers[id] !== undefined) {
        delete nextAnswers[id];
        changed = true;
      }
    }

    if (!changed) break;
  }

  return nextAnswers;
}

export function getApplicableRules(
  answers: DiagnosticRuleValues,
  rules: readonly DiagnosticRule[] = REPORT_RULES,
) {
  return rules.filter(
    (rule) => rule.enabled && evaluateCondition(rule.condition, answers),
  );
}

export function selectApplicableDefinitions<
  Definition extends { condition?: DiagnosticCondition },
>(definitions: readonly Definition[], values: DiagnosticRuleValues) {
  return definitions.filter(
    (definition) =>
      !definition.condition || evaluateCondition(definition.condition, values),
  );
}
