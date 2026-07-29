import { findProfessionProfile } from "../../data/professions";
import type {
  DiagnosticAnswers,
  DiagnosticFacts,
  DiagnosticRuleValues,
} from "../../types/diagnostic";
import type { LegalFormRecommendationSet } from "../../types/knowledge";

import { recommendLegalForms } from "./legalFormEngine";

const MULTIPLE_PEOPLE_VALUES = new Set(["2", "3", "4+", "2-5", "6-20", "21+"]);
const ACTIVE_TEAM_VALUES = new Set(["2-5", "6-20", "21+"]);

function deriveBaseFacts(answers: DiagnosticAnswers): DiagnosticFacts {
  const services = new Set(answers.services ?? []);
  const profile = answers.activityDomain
    ? findProfessionProfile(answers.activityDomain)
    : undefined;
  const hasEmployees =
    answers.plansEmployees === "yes" ||
    services.has("payroll") ||
    services.has("insurance") ||
    (answers.stage === "active" && ACTIVE_TEAM_VALUES.has(answers.teamSize ?? ""));

  return {
    isCreation: answers.stage === "idea" || answers.stage === "ready",
    isExistingBusiness: answers.stage === "active",
    hasEmployees,
    hasMultiplePeople: MULTIPLE_PEOPLE_VALUES.has(answers.teamSize ?? ""),
    hasInternationalSales: answers.salesScope === "international",
    isRegulated: answers.activityDomain === "regulated",
    needsPermitResolution:
      answers.activityDomain === "regulated" && answers.permitsStatus !== "obtained",
    isSalariedTransition:
      answers.employmentStatus === "salaried" && answers.keepEmployment === "yes",
    hasPhysicalAssets: profile?.riskTags.includes("physical-assets") ?? false,
    hasDigitalExposure:
      profile?.riskTags.includes("digital") === true ||
      answers.salesScope === "international" ||
      services.has("digital"),
    needsIncomeProtection:
      answers.employmentStatus === "independent" || answers.teamSize === "1",
    primaryLegalForm: "",
    recommendedLegalForms: [],
    isCapitalCompany: false,
    isAssociation: false,
    needsCapitalDeposit: false,
    needsArticles: false,
    needsAvsRegistration: false,
    needsEmployerRegistration: hasEmployees,
    needsCommercialRegister: false,
    needsCommercialRegisterAssessment: false,
    needsVatAssessment: Boolean(answers.stage),
    needsBookkeepingSetup: Boolean(answers.stage),
  };
}

function completeFacts(
  baseFacts: DiagnosticFacts,
  recommendations: LegalFormRecommendationSet,
): DiagnosticFacts {
  const primaryLegalForm = recommendations.primary.code;
  const isCapitalCompany = primaryLegalForm === "sarl" || primaryLegalForm === "sa";
  const isAssociation = primaryLegalForm === "association";
  const needsArticles = isCapitalCompany || isAssociation;

  return {
    ...baseFacts,
    primaryLegalForm,
    recommendedLegalForms: [
      primaryLegalForm,
      ...recommendations.alternatives.map((item) => item.code),
    ],
    isCapitalCompany,
    isAssociation,
    needsCapitalDeposit: baseFacts.isCreation && isCapitalCompany,
    needsArticles: baseFacts.isCreation && needsArticles,
    needsAvsRegistration: baseFacts.isCreation && primaryLegalForm === "individual",
    needsEmployerRegistration:
      baseFacts.isCreation && (baseFacts.hasEmployees || isCapitalCompany),
    needsCommercialRegister: baseFacts.isCreation && isCapitalCompany,
    needsCommercialRegisterAssessment:
      baseFacts.isCreation && (primaryLegalForm === "individual" || isAssociation),
    needsIncomeProtection:
      baseFacts.needsIncomeProtection || primaryLegalForm === "individual",
  };
}

export type DiagnosticContext = {
  answers: DiagnosticAnswers;
  facts: DiagnosticFacts;
  values: DiagnosticRuleValues;
  legalFormRecommendations: LegalFormRecommendationSet;
};

export function createDiagnosticContext(answers: DiagnosticAnswers): DiagnosticContext {
  const baseFacts = deriveBaseFacts(answers);
  const legalFormRecommendations = recommendLegalForms(answers, {
    ...answers,
    ...baseFacts,
  });
  const facts = completeFacts(baseFacts, legalFormRecommendations);

  return {
    answers,
    facts,
    values: { ...answers, ...facts },
    legalFormRecommendations,
  };
}
