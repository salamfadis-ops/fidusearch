import type { VigilanceDefinition } from "../types/knowledge";

export const VIGILANCE_POINTS: readonly VigilanceDefinition[] = [
  {
    id: "vat-forgotten",
    title: "TVA non évaluée",
    description:
      "Le chiffre d’affaires prévisionnel et la nature des prestations doivent être confrontés aux règles d’assujettissement.",
    severity: "high",
    priority: "important",
    order: 10,
    condition: { field: "needsVatAssessment", operator: "equals", value: true },
    why: "Le questionnaire ne demande pas le chiffre d’affaires attendu et ne peut donc pas conclure automatiquement.",
    importance:
      "L’entreprise doit se réévaluer lorsque les prévisions ou l’activité évoluent.",
    riskAvoided: "TVA non facturée, marge absorbée par l’impôt ou inscription tardive.",
    sourceIds: ["estv-vat-liability"],
  },
  {
    id: "legal-form-unresolved",
    title: "Structure juridique non validée",
    description:
      "La recommandation automatique doit être confirmée avec les paramètres financiers, fiscaux et personnels absents du questionnaire.",
    severity: "high",
    priority: "urgent",
    order: 5,
    condition: { field: "legalForm", operator: "equals", value: "undecided" },
    why: "Le choix de structure est encore ouvert.",
    importance:
      "Il commande la responsabilité, le capital, la comptabilité et les assurances sociales.",
    riskAvoided:
      "Mauvais choix de structure ou transformation coûteuse après le lancement.",
    sourceIds: [
      "seco-legal-individual",
      "seco-legal-sarl",
      "seco-legal-sa",
      "seco-legal-association",
    ],
  },
  {
    id: "individual-liability-with-employees",
    title: "Responsabilité personnelle avec engagements",
    description:
      "Une entreprise individuelle avec personnel ou engagements significatifs expose directement la fortune privée.",
    severity: "high",
    priority: "important",
    order: 20,
    condition: {
      all: [
        { field: "primaryLegalForm", operator: "equals", value: "individual" },
        { field: "hasEmployees", operator: "equals", value: true },
      ],
    },
    why: "La recommandation principale reste individuelle alors que le projet comporte un signal d’emploi.",
    importance:
      "La séparation des patrimoines mérite une comparaison approfondie avec une Sàrl.",
    riskAvoided: "Exposition personnelle sous-estimée en cas de dette ou de dommage.",
    sourceIds: ["seco-legal-individual", "seco-legal-sarl"],
  },
  {
    id: "professional-liability-gap",
    title: "RC professionnelle à confirmer",
    description:
      "La couverture et son caractère éventuellement obligatoire doivent être vérifiés pour la profession exacte.",
    severity: "high",
    priority: "important",
    order: 30,
    condition: {
      field: "activityDomain",
      operator: "in",
      value: ["artisan", "services", "regulated"],
    },
    why: "Le domaine peut causer un dommage matériel, corporel ou financier à un tiers.",
    importance:
      "Une catégorie générale ne suffit pas à déterminer les exigences de la profession précise.",
    riskAvoided:
      "Réclamation non couverte ou non-respect d’une exigence professionnelle.",
    sourceIds: ["seco-business-insurance"],
  },
  {
    id: "income-protection-gap",
    title: "Protection du revenu sous-estimée",
    description:
      "Le budget personnel doit intégrer un scénario d’incapacité temporaire de travail.",
    severity: "medium",
    priority: "important",
    order: 40,
    condition: { field: "needsIncomeProtection", operator: "equals", value: true },
    why: "Le projet dépend fortement du travail de l’entrepreneur.",
    importance:
      "Les charges privées et professionnelles continuent souvent pendant un arrêt.",
    riskAvoided:
      "Interruption du projet ou difficultés personnelles faute de revenu de remplacement.",
    sourceIds: ["seco-business-insurance", "seco-independent-guide"],
  },
  {
    id: "bookkeeping-underestimated",
    title: "Comptabilité préparée trop tard",
    description:
      "L’outil, le classement et les responsabilités doivent exister avant l’accumulation des premières pièces.",
    severity: "medium",
    priority: "important",
    order: 50,
    condition: { field: "needsBookkeepingSetup", operator: "equals", value: true },
    why: "Le projet est en lancement ou l’accompagnement comptable est explicitement demandé.",
    importance:
      "Une comptabilité fiable soutient les déclarations, la trésorerie et les décisions.",
    riskAvoided: "Retards, corrections coûteuses ou perte de visibilité financière.",
    sourceIds: ["seco-accounting"],
  },
  {
    id: "permits-blocking",
    title: "Lancement conditionné par les autorisations",
    description:
      "Aucune date de démarrage ferme ne devrait reposer sur une autorisation non obtenue ou non qualifiée.",
    severity: "blocking",
    priority: "urgent",
    order: 1,
    condition: { field: "needsPermitResolution", operator: "equals", value: true },
    why: "Les réponses indiquent une activité réglementée sans autorisations confirmées.",
    importance: "Le droit d’exercer constitue un prérequis au lancement effectif.",
    riskAvoided:
      "Exercice illicite, fermeture, sanction ou investissement irrécupérable.",
    sourceIds: ["seco-independent-guide"],
  },
  {
    id: "international-tax-treatment",
    title: "Flux internationaux non qualifiés",
    description:
      "Les pays, prestations et flux doivent être analysés avant de fixer prix, factures et conditions de vente.",
    severity: "high",
    priority: "important",
    order: 25,
    condition: {
      field: "hasInternationalSales",
      operator: "equals",
      value: true,
    },
    why: "Le projet prévoit des ventes hors de Suisse.",
    importance:
      "La TVA, les formalités et le lieu de la prestation dépendent des flux concrets.",
    riskAvoided:
      "Facturation incorrecte, obligations étrangères ignorées ou coûts non intégrés.",
    sourceIds: ["estv-vat-liability"],
  },
  {
    id: "employment-contract-conflict",
    title: "Cumul avec un emploi salarié",
    description:
      "Le contrat de travail et les devoirs de fidélité, de confidentialité ou de non-concurrence doivent être relus.",
    severity: "high",
    priority: "important",
    order: 15,
    condition: {
      field: "isSalariedTransition",
      operator: "equals",
      value: true,
    },
    why: "L’emploi salarié sera conservé pendant le lancement.",
    importance:
      "Le projet doit être compatible avec les engagements actuels et le temps réellement disponible.",
    riskAvoided:
      "Conflit contractuel, utilisation indue d’informations ou calendrier irréaliste.",
    sourceIds: ["seco-independent-guide"],
  },
  {
    id: "association-purpose",
    title: "But idéal de l’association à confirmer",
    description:
      "Le projet doit poursuivre un but idéal et ne pas organiser la distribution de bénéfices aux membres.",
    severity: "blocking",
    priority: "urgent",
    order: 2,
    condition: { field: "isAssociation", operator: "equals", value: true },
    why: "L’association est la structure principale retenue ou déclarée.",
    importance:
      "Cette forme ne convient pas à l’exploitation ordinaire d’un projet lucratif distribuant ses résultats.",
    riskAvoided: "Structure incompatible avec le véritable but économique du projet.",
    sourceIds: ["seco-legal-association"],
  },
] as const;
