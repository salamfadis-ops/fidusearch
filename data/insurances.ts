import type { InsuranceDefinition } from "../types/knowledge";

export const INSURANCES: readonly InsuranceDefinition[] = [
  {
    id: "professional-liability",
    title: "Responsabilité civile professionnelle",
    description:
      "Couvre, selon le contrat, les conséquences de fautes professionnelles ou de dommages causés à des tiers.",
    requirement: "conditional",
    professions: ["artisan", "services", "regulated"],
    priority: "important",
    order: 10,
    condition: {
      field: "activityDomain",
      operator: "in",
      value: ["artisan", "services", "regulated"],
    },
    why: "L’activité comporte un risque de dommage matériel, corporel, financier ou de conseil.",
    importance:
      "Certaines professions peuvent être soumises à une obligation spécifique ; les autres doivent calibrer la couverture au risque réel.",
    riskAvoided:
      "Charge financière d’une réclamation ou exercice sans couverture exigée par la profession.",
    sourceIds: ["seco-business-insurance"],
  },
  {
    id: "income-protection",
    title: "Perte de gain maladie et accident",
    description:
      "Maintient tout ou partie du revenu lorsque la personne clé ne peut plus travailler pendant une période couverte.",
    requirement: "optional",
    professions: ["all"],
    priority: "important",
    order: 20,
    condition: { field: "needsIncomeProtection", operator: "equals", value: true },
    why: "Le revenu ou la continuité du projet dépend directement de l’activité de l’entrepreneur.",
    importance:
      "Les indépendants ne bénéficient pas automatiquement de la même protection qu’un salarié.",
    riskAvoided:
      "Absence de revenu et incapacité à couvrir les charges fixes pendant un arrêt.",
    sourceIds: ["seco-business-insurance", "seco-independent-guide"],
  },
  {
    id: "laa",
    title: "Assurance-accidents LAA",
    description:
      "Assurance obligatoire des salariés contre les accidents professionnels et maladies professionnelles, avec extension selon le temps de travail.",
    requirement: "mandatory",
    professions: ["all"],
    priority: "urgent",
    order: 30,
    condition: { field: "hasEmployees", operator: "equals", value: true },
    why: "Le projet comporte un signal de salariés actuels ou planifiés.",
    importance:
      "Les salariés occupés en Suisse doivent être assurés conformément à la LAA.",
    riskAvoided:
      "Défaut de couverture, primes rétroactives et prise en charge directe d’un accident.",
    sourceIds: ["suva-laa", "seco-independent-guide"],
  },
  {
    id: "laa-capital-founder",
    title: "Statut LAA du dirigeant de société",
    description:
      "Confirmer la couverture accident du fondateur actif et salarié de sa Sàrl ou SA.",
    requirement: "conditional",
    professions: ["all"],
    priority: "important",
    order: 31,
    condition: {
      all: [
        { field: "isCapitalCompany", operator: "equals", value: true },
        { field: "hasEmployees", operator: "equals", value: false },
      ],
    },
    why: "La forme recommandée est une société de capitaux, mais le questionnaire ne confirme pas encore la relation salariale du dirigeant.",
    importance:
      "La couverture dépend du statut concret et de l’activité exercée dans la société.",
    riskAvoided: "Dirigeant actif sans couverture accident correctement organisée.",
    sourceIds: ["suva-laa", "seco-business-insurance"],
  },
  {
    id: "lpp",
    title: "Prévoyance professionnelle LPP",
    description:
      "Affiliation au deuxième pilier pour les salariés qui remplissent les conditions légales, notamment de salaire.",
    requirement: "conditional",
    professions: ["all"],
    priority: "important",
    order: 40,
    condition: {
      any: [
        { field: "hasEmployees", operator: "equals", value: true },
        { field: "isCapitalCompany", operator: "equals", value: true },
      ],
    },
    why: "Des relations de travail sont prévues ou découlent de la société de capitaux.",
    importance:
      "L’affiliation devient obligatoire pour les salariés soumis qui franchissent les conditions légales en vigueur.",
    riskAvoided:
      "Affiliation tardive, lacune de prévoyance ou régularisation rétroactive.",
    sourceIds: ["avs-lpp"],
  },
  {
    id: "legal-protection",
    title: "Protection juridique d’entreprise",
    description:
      "Prend en charge, selon le contrat, certains frais de défense et de litiges liés à l’activité.",
    requirement: "optional",
    professions: ["all"],
    priority: "optimization",
    order: 60,
    condition: { field: "stage", operator: "isAnswered", value: true },
    why: "Toute activité peut être confrontée à un litige contractuel, administratif ou commercial.",
    importance:
      "La couverture doit être comparée aux risques, exclusions et capacités financières de l’entreprise.",
    riskAvoided:
      "Frais juridiques imprévus ou renoncement à défendre une position justifiée.",
    sourceIds: ["seco-business-insurance"],
  },
  {
    id: "inventory-insurance",
    title: "Assurance inventaire et biens mobiliers",
    description:
      "Protège selon le contrat les marchandises, machines, outils, ordinateurs et autres biens professionnels.",
    requirement: "optional",
    professions: ["artisan", "commerce"],
    priority: "important",
    order: 50,
    condition: { field: "hasPhysicalAssets", operator: "equals", value: true },
    why: "Le domaine implique généralement des marchandises, outils, équipements ou stocks.",
    importance:
      "La somme assurée doit correspondre à l’inventaire réel et aux risques du site.",
    riskAvoided:
      "Perte d’exploitation ou remplacement de matériel financé uniquement par la trésorerie.",
    sourceIds: ["seco-business-insurance"],
  },
  {
    id: "cyber-insurance",
    title: "Assurance cyber",
    description:
      "Peut couvrir assistance, restauration, responsabilité envers des tiers et certaines pertes après un incident cyber.",
    requirement: "optional",
    professions: ["commerce", "services", "regulated"],
    priority: "optimization",
    order: 70,
    condition: { field: "hasDigitalExposure", operator: "equals", value: true },
    why: "Le projet dépend de données, de systèmes numériques ou de ventes en ligne ou à distance.",
    importance:
      "L’assurance complète une stratégie de prévention mais ne remplace ni sauvegardes ni mesures de sécurité.",
    riskAvoided:
      "Coûts de restauration, interruption d’activité et responsabilité après une fuite de données.",
    sourceIds: ["seco-cybersecurity"],
  },
] as const;
