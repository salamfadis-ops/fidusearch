import type { DocumentDefinition } from "../types/knowledge";

export const DOCUMENTS: readonly DocumentDefinition[] = [
  {
    id: "identity-document",
    title: "Pièce d’identité",
    description: "Copie lisible de la pièce d’identité des fondateurs ou représentants.",
    category: "identity",
    priority: "urgent",
    order: 10,
    condition: { field: "isCreation", operator: "equals", value: true },
    why: "Le dossier de création doit identifier les personnes qui fondent ou représentent l’entité.",
    importance:
      "Les intervenants et autorités doivent pouvoir contrôler l’identité et les signatures.",
    riskAvoided: "Dossier bloqué pour identification ou signature incomplète.",
    sourceIds: ["seco-company-registration"],
  },
  {
    id: "registered-address",
    title: "Adresse et siège",
    description:
      "Adresse complète du siège et, si nécessaire, justificatif de domiciliation.",
    category: "address",
    priority: "urgent",
    order: 20,
    condition: { field: "isCreation", operator: "equals", value: true },
    why: "Le siège détermine notamment le registre cantonal et les autorités compétentes.",
    importance:
      "L’adresse doit être stabilisée pour les statuts, formulaires et correspondances.",
    riskAvoided: "Incohérences entre les documents ou dépôt auprès du mauvais canton.",
    sourceIds: ["seco-company-registration", "seco-statutes"],
  },
  {
    id: "company-name",
    title: "Nom de l’entreprise",
    description: "Choix principal et variantes du nom, vérifiés avant le dépôt.",
    category: "company",
    priority: "important",
    order: 30,
    condition: { field: "isCreation", operator: "equals", value: true },
    why: "La raison de commerce obéit à des règles différentes selon la forme juridique.",
    importance: "Le nom doit être disponible, conforme et cohérent sur tout le dossier.",
    riskAvoided:
      "Refus du registre, confusion avec une autre entité ou changement tardif de marque.",
    sourceIds: ["seco-company-registration"],
  },
  {
    id: "corporate-purpose",
    title: "Objet social ou description du but",
    description:
      "Formulation précise des activités, marchés et prestations de l’entreprise.",
    category: "company",
    priority: "urgent",
    order: 40,
    condition: { field: "isCreation", operator: "equals", value: true },
    why: "Le but doit être repris dans les statuts ou le dossier de création.",
    importance:
      "Il délimite les activités déclarées sans bloquer inutilement leur évolution.",
    riskAvoided:
      "Objet trop vague, trop restrictif ou incohérent avec les autorisations demandées.",
    sourceIds: ["seco-statutes"],
  },
  {
    id: "articles-of-association",
    title: "Statuts",
    description:
      "Version finalisée des statuts adaptée à la forme et à la gouvernance retenues.",
    category: "governance",
    priority: "urgent",
    order: 50,
    condition: { field: "needsArticles", operator: "equals", value: true },
    why: "La forme recommandée nécessite un cadre statutaire.",
    importance:
      "Les statuts formalisent le but, le siège, le capital et les règles d’organisation.",
    riskAvoided: "Constitution impossible ou gouvernance source de conflits futurs.",
    sourceIds: ["seco-statutes", "seco-legal-association"],
  },
  {
    id: "capital-certificate",
    title: "Attestation de libération du capital",
    description: "Attestation bancaire et répartition du capital entre les fondateurs.",
    category: "capital",
    priority: "urgent",
    order: 60,
    condition: { field: "needsCapitalDeposit", operator: "equals", value: true },
    why: "Une Sàrl ou une SA nécessite la libération du capital prévu.",
    importance: "Le notaire et le registre ont besoin de la preuve du capital constitué.",
    riskAvoided: "Acte constitutif retardé ou répartition du capital contestée.",
    sourceIds: ["seco-legal-sarl", "seco-legal-sa"],
  },
  {
    id: "diplomas-certificates",
    title: "Diplômes et certificats professionnels",
    description:
      "Diplômes, attestations d’expérience et reconnaissances utiles à l’autorisation.",
    category: "regulated",
    priority: "urgent",
    order: 15,
    condition: { field: "isRegulated", operator: "equals", value: true },
    why: "L’activité est déclarée comme potentiellement réglementée.",
    importance:
      "Certaines autorisations dépendent de qualifications ou d’une reconnaissance formelle.",
    riskAvoided:
      "Demande d’autorisation incomplète ou impossibilité de démontrer la qualification requise.",
    sourceIds: ["seco-independent-guide"],
  },
  {
    id: "permit-evidence",
    title: "Autorisations et échanges avec l’autorité",
    description:
      "Décisions, demandes, preuves de dépôt et correspondances déjà disponibles.",
    category: "regulated",
    priority: "urgent",
    order: 16,
    condition: { field: "isRegulated", operator: "equals", value: true },
    why: "Le rapport doit distinguer les autorisations obtenues, en cours et encore à demander.",
    importance:
      "Un dossier centralisé permet de suivre précisément les conditions de lancement.",
    riskAvoided: "Autorisation supposée acquise ou échéance administrative manquée.",
    sourceIds: ["seco-independent-guide"],
  },
  {
    id: "employment-plan",
    title: "Plan des engagements",
    description: "Rôles, dates d’entrée, taux d’activité et budgets salariaux envisagés.",
    category: "employment",
    priority: "important",
    order: 70,
    condition: { field: "hasEmployees", operator: "equals", value: true },
    why: "Le projet prévoit ou signale la présence de personnel.",
    importance:
      "Les assurances et la paie dépendent des conditions concrètes d’engagement.",
    riskAvoided:
      "Budget salarial incomplet ou affiliations sociales préparées trop tard.",
    sourceIds: ["seco-independent-guide", "avs-lpp", "suva-laa"],
  },
  {
    id: "financial-forecast",
    title: "Prévisions financières",
    description:
      "Hypothèses de revenus, coûts, trésorerie et financement sur une période adaptée.",
    category: "finance",
    priority: "important",
    order: 80,
    condition: { field: "services", operator: "includes", value: "business-plan" },
    why: "Un besoin de business plan ou de financement est explicitement sélectionné.",
    importance:
      "Les hypothèses financières soutiennent la décision de structure et le dialogue bancaire.",
    riskAvoided: "Besoin de financement sous-estimé ou modèle non soutenable.",
    sourceIds: ["seco-accounting"],
  },
  {
    id: "international-flow-map",
    title: "Carte des marchés et flux internationaux",
    description:
      "Pays, clients, fournisseurs, devises et nature des biens ou services concernés.",
    category: "international",
    priority: "important",
    order: 75,
    condition: {
      field: "hasInternationalSales",
      operator: "equals",
      value: true,
    },
    why: "Des ventes à l’étranger sont prévues.",
    importance:
      "La qualification des flux précède l’analyse TVA, douanière et contractuelle.",
    riskAvoided:
      "Traitement fiscal ou administratif inadapté aux opérations transfrontalières.",
    sourceIds: ["estv-vat-liability"],
  },
] as const;
