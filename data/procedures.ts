import type { ProcedureDefinition } from "../types/knowledge";

export const PROCEDURES: readonly ProcedureDefinition[] = [
  {
    id: "resolve-permits",
    title: "Confirmer les autorisations d’exercer",
    description:
      "Identifier l’autorité compétente, les conditions d’accès et les justificatifs requis avant le lancement.",
    priority: "urgent",
    order: 5,
    authority: "multiple",
    estimatedTime: "1–2 h de préparation",
    condition: { field: "needsPermitResolution", operator: "equals", value: true },
    why: "L’activité est déclarée comme potentiellement réglementée et les autorisations ne sont pas confirmées.",
    importance:
      "Le droit d’exercer doit être clarifié avant les engagements commerciaux ou financiers.",
    riskAvoided:
      "Démarrage non autorisé, retard d’ouverture ou dépenses devenues inutiles.",
    sourceIds: ["seco-independent-guide"],
  },
  {
    id: "choose-legal-form",
    title: "Valider la forme juridique",
    description:
      "Comparer responsabilité, capital, gouvernance, fiscalité et assurances sociales avec les recommandations du diagnostic.",
    priority: "urgent",
    order: 10,
    authority: "private",
    estimatedTime: "45–90 min de comparaison",
    condition: { field: "legalForm", operator: "equals", value: "undecided" },
    why: "Aucune forme juridique n’est encore arrêtée.",
    importance:
      "Cette décision conditionne les documents, le capital, le registre et le statut social.",
    riskAvoided: "Choix coûteux à corriger ou responsabilité personnelle mal anticipée.",
    sourceIds: [
      "seco-legal-individual",
      "seco-legal-sarl",
      "seco-legal-sa",
      "seco-legal-association",
    ],
  },
  {
    id: "open-capital-account",
    title: "Ouvrir un compte de consignation du capital",
    description:
      "Déposer le capital requis auprès d’une banque et obtenir l’attestation destinée à la constitution.",
    priority: "urgent",
    order: 20,
    authority: "private",
    estimatedTime: "1–3 jours ouvrés",
    condition: { field: "needsCapitalDeposit", operator: "equals", value: true },
    why: "La forme recommandée est une société de capitaux.",
    importance:
      "La preuve de libération du capital fait partie du dossier de constitution.",
    riskAvoided: "Blocage de l’acte constitutif ou sous-capitalisation du dossier.",
    sourceIds: ["seco-legal-sarl", "seco-legal-sa"],
  },
  {
    id: "draft-articles",
    title: "Préparer les statuts et l’objet social",
    description:
      "Formaliser raison sociale, siège, but, capital et règles essentielles de gouvernance.",
    priority: "urgent",
    order: 30,
    authority: "private",
    estimatedTime: "1–2 h de préparation",
    condition: { field: "needsArticles", operator: "equals", value: true },
    why: "La structure recommandée nécessite des statuts.",
    importance:
      "Les statuts constituent le socle juridique et organisationnel de l’entité.",
    riskAvoided: "Dossier incomplet, gouvernance ambiguë ou clauses inadaptées.",
    sourceIds: ["seco-statutes", "seco-legal-association"],
  },
  {
    id: "notarial-incorporation",
    title: "Organiser l’acte constitutif",
    description:
      "Faire authentifier la constitution et les statuts par un notaire avant le dépôt au registre.",
    priority: "urgent",
    order: 40,
    authority: "private",
    estimatedTime: "1 rendez-vous",
    condition: { field: "isCapitalCompany", operator: "equals", value: true },
    why: "Une Sàrl ou une SA est recommandée comme structure principale.",
    importance: "L’acte authentique est une étape constitutive de ces sociétés.",
    riskAvoided: "Refus ou retard d’inscription au registre du commerce.",
    sourceIds: ["seco-legal-sarl", "seco-legal-sa", "seco-company-registration"],
  },
  {
    id: "commercial-register",
    title: "Déposer l’inscription au registre du commerce",
    description:
      "Préparer les signatures, pièces et formulaires puis déposer le dossier auprès du registre cantonal compétent.",
    priority: "urgent",
    order: 50,
    authority: "canton",
    estimatedTime: "5–10 jours ouvrés",
    condition: { field: "needsCommercialRegister", operator: "equals", value: true },
    why: "La forme recommandée requiert une inscription constitutive ou obligatoire.",
    importance:
      "La Sàrl et la SA acquièrent leur personnalité juridique par cette inscription.",
    riskAvoided:
      "Activité exercée sous une entité non constituée ou dossier juridiquement incomplet.",
    sourceIds: ["seco-company-registration", "seco-legal-sarl", "seco-legal-sa"],
  },
  {
    id: "commercial-register-assessment",
    title: "Vérifier l’obligation d’inscription au registre",
    description:
      "Contrôler si l’activité, son organisation et son chiffre d’affaires rendent l’inscription obligatoire ou opportune.",
    priority: "important",
    order: 50,
    authority: "canton",
    estimatedTime: "30–60 min d’analyse",
    condition: {
      field: "needsCommercialRegisterAssessment",
      operator: "equals",
      value: true,
    },
    why: "L’obligation dépend d’éléments que le questionnaire ne mesure pas complètement.",
    importance:
      "L’inscription influence la publicité, la raison de commerce et le régime de poursuite.",
    riskAvoided:
      "Omission d’une inscription obligatoire ou formalités entreprises trop tard.",
    sourceIds: ["seco-legal-individual", "seco-legal-association"],
  },
  {
    id: "avs-independent-registration",
    title: "Demander la reconnaissance AVS de l’activité indépendante",
    description:
      "Transmettre la demande et les justificatifs à la caisse de compensation compétente.",
    priority: "urgent",
    order: 60,
    authority: "canton",
    estimatedTime: "30–60 min de préparation",
    condition: { field: "needsAvsRegistration", operator: "equals", value: true },
    why: "La forme individuelle implique un statut d’indépendant à faire reconnaître par la caisse.",
    importance:
      "La caisse décide du statut au regard des conditions économiques réelles.",
    riskAvoided:
      "Cotisations rétroactives, faux statut d’indépendant ou couverture sociale inadaptée.",
    sourceIds: ["avs-independent-status", "seco-independent-guide"],
  },
  {
    id: "employer-compensation-fund",
    title: "Affilier l’employeur à une caisse de compensation",
    description:
      "Organiser l’annonce des personnes salariées et le décompte des cotisations sociales.",
    priority: "important",
    order: 65,
    authority: "canton",
    estimatedTime: "1–2 h de préparation",
    condition: {
      field: "needsEmployerRegistration",
      operator: "equals",
      value: true,
    },
    why: "Le projet comporte un signal d’emploi ou une société de capitaux dont le dirigeant est salarié.",
    importance:
      "L’employeur doit organiser correctement les annonces et cotisations sociales.",
    riskAvoided:
      "Arriérés de cotisations, corrections de salaires ou défaut de couverture.",
    sourceIds: ["seco-independent-guide", "avs-lpp"],
  },
  {
    id: "vat-assessment",
    title: "Évaluer l’assujettissement à la TVA",
    description:
      "Projeter le chiffre d’affaires déterminant, qualifier les prestations et décider si une inscription obligatoire ou volontaire doit être préparée.",
    priority: "important",
    order: 70,
    authority: "federal",
    estimatedTime: "1–2 h d’analyse",
    condition: { field: "needsVatAssessment", operator: "equals", value: true },
    why: "Toute activité entrepreneuriale doit vérifier sa situation TVA ; le questionnaire ne collecte pas le chiffre d’affaires attendu.",
    importance:
      "Pour une entreprise ordinaire, l’AFC indique un seuil de CHF 100’000 de chiffre d’affaires déterminant mondial, avec des exceptions et possibilités d’inscription volontaire.",
    riskAvoided:
      "TVA non facturée, inscription tardive ou prix calculés sur une hypothèse fiscale erronée.",
    sourceIds: ["estv-vat-liability"],
  },
  {
    id: "insurance-package-review",
    title: "Valider le paquet d’assurances",
    description:
      "Confirmer les couvertures obligatoires, conditionnelles et facultatives proposées par le diagnostic.",
    priority: "important",
    order: 75,
    authority: "private",
    estimatedTime: "45–90 min",
    condition: { field: "stage", operator: "isAnswered", value: true },
    why: "Les risques sociaux et d’entreprise varient selon la forme, le personnel et le domaine.",
    importance:
      "Les affiliations obligatoires doivent être distinguées des couvertures choisies après analyse du risque.",
    riskAvoided:
      "Défaut d’assurance obligatoire, doublon de couverture ou risque majeur laissé sans financement.",
    sourceIds: ["seco-business-insurance", "suva-laa", "avs-lpp"],
  },
  {
    id: "bookkeeping-setup",
    title: "Mettre en place la comptabilité",
    description:
      "Choisir le plan comptable, l’outil, les responsabilités et le circuit de conservation des pièces.",
    priority: "important",
    order: 80,
    authority: "private",
    estimatedTime: "2–4 h de mise en place",
    condition: { field: "needsBookkeepingSetup", operator: "equals", value: true },
    why: "La comptabilité doit être opérationnelle dès les premières transactions.",
    importance:
      "Les obligations diffèrent selon la forme et la taille, mais toutes les activités doivent tracer leurs opérations.",
    riskAvoided:
      "Pièces perdues, déclarations inexactes ou pilotage financier insuffisant.",
    sourceIds: ["seco-accounting", "seco-legal-individual"],
  },
  {
    id: "operating-bank-account",
    title: "Séparer les flux bancaires professionnels",
    description:
      "Ouvrir ou finaliser le compte d’exploitation et définir les personnes autorisées.",
    priority: "optimization",
    order: 90,
    authority: "private",
    estimatedTime: "30–60 min de préparation",
    condition: { field: "isCreation", operator: "equals", value: true },
    why: "Le projet entre en phase de création ou de lancement.",
    importance:
      "Des flux séparés simplifient la comptabilité, le contrôle et la relation avec la fiduciaire.",
    riskAvoided:
      "Mélange des dépenses privées et professionnelles ou justificatifs difficiles à reconstituer.",
    sourceIds: ["seco-accounting"],
  },
] as const;
