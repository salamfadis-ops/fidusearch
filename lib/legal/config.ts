export type LegalConfigurationField = {
  label: string;
  value: string;
  pending?: boolean;
};

export const legalConfig = {
  brand: "Fidusearch",
  operator: {
    legalName: {
      label: "Raison sociale",
      value: "VYDA SA",
    },
    address: {
      label: "Adresse complète",
      value: "TODO – renseigner l’adresse complète du siège de VYDA SA",
      pending: true,
    },
    uid: {
      label: "Numéro IDE/CHE",
      value: "TODO – renseigner le numéro IDE/CHE de VYDA SA",
      pending: true,
    },
    commercialRegister: {
      label: "Registre du commerce",
      value: "TODO – préciser le canton et la référence d’inscription",
      pending: true,
    },
    contactEmail: {
      label: "E-mail de contact",
      value: "TODO – confirmer l’adresse e-mail juridique et confidentialité",
      pending: true,
    },
    publicationManager: {
      label: "Responsable de publication",
      value: "TODO – renseigner le nom et la fonction du responsable de publication",
      pending: true,
    },
    hostingProvider: {
      label: "Hébergeur",
      value: "TODO – renseigner la raison sociale et l’adresse de l’hébergeur",
      pending: true,
    },
  } satisfies Record<string, LegalConfigurationField>,
  privacy: {
    updatedAt: "28 juillet 2026",
    retention:
      "TODO – confirmer les durées de conservation par catégorie de données et les critères de suppression",
    technicalProviders:
      "TODO – dresser la liste des prestataires techniques et préciser leur rôle",
    hosting:
      "TODO – confirmer l’hébergeur, le pays d’hébergement et les lieux de traitement",
    analytics:
      "TODO – confirmer les cookies utilisés, l’outil de mesure d’audience éventuel et le mécanisme de consentement applicable",
    security:
      "TODO – documenter les mesures techniques et organisationnelles appliquées en production",
    foreignTransfers:
      "TODO – confirmer l’existence ou l’absence de transferts à l’étranger, les pays concernés et les garanties applicables",
  },
} as const;

export const legalTodoItems = [
  legalConfig.operator.address.value,
  legalConfig.operator.uid.value,
  legalConfig.operator.commercialRegister.value,
  legalConfig.operator.contactEmail.value,
  legalConfig.operator.publicationManager.value,
  legalConfig.operator.hostingProvider.value,
  legalConfig.privacy.retention,
  legalConfig.privacy.technicalProviders,
  legalConfig.privacy.hosting,
  legalConfig.privacy.analytics,
  legalConfig.privacy.security,
  legalConfig.privacy.foreignTransfers,
] as const;
