import {
  ACTIVE_BASE_BUDGET,
  ACTIVE_SERVICE_MONTHLY_BUDGET,
  ACTIVE_SERVICE_SETUP_BUDGET,
  ACTIVE_TEAM_MONTHLY_BUDGET,
  ACTIVE_TEAM_SETUP_BUDGET,
  ANALYSIS_DISCLAIMER,
  ANALYSIS_RULES_VERSION,
  CREATION_BASE_BUDGET,
  CREATION_BASE_TIMELINE,
  CREATION_SERVICE_MONTHLY_BUDGET,
  CREATION_SERVICE_SETUP_BUDGET,
  CREATION_TEAM_MONTHLY_BUDGET,
  CREATION_TEAM_SETUP_BUDGET,
  LEGAL_FORM_LABELS,
  SCORE_RULES,
  type CostRange,
} from "./rules";
import type {
  AnalysisInput,
  BudgetEstimate,
  CapitalRequirement,
  DocumentCategory,
  LegalFormAlternative,
  LegalFormCode,
  LegalFormRecommendation,
  MoneyRange,
  NextStep,
  QuestionnaireAnalysis,
  ReadinessScore,
  RecommendationCode,
  RequiredDocument,
  ScoreLevel,
  TimelineEstimate,
} from "../../types/analysis";

type NormalizedInput = AnalysisInput & { services: string[] };

const CORPORATE_FORMS = new Set<RecommendationCode>(["sarl", "sa"]);

function normalizeInput(input: AnalysisInput): NormalizedInput {
  return {
    ...input,
    activity: input.activity.trim(),
    services: [...new Set(input.services)],
  };
}

function hasService(input: NormalizedInput, service: string) {
  return input.services.includes(service);
}

function getDefinedNeedCount(input: NormalizedInput) {
  return input.services.filter((service) => service !== "guidance").length;
}

function getScoreLevel(value: number): Pick<ReadinessScore, "level" | "label"> {
  if (value >= SCORE_RULES.levels.priorityFrom) {
    return { level: "priority", label: "Dossier prioritaire" };
  }

  if (value >= SCORE_RULES.levels.readyFrom) {
    return { level: "ready", label: "Projet prêt à avancer" };
  }

  if (value >= SCORE_RULES.levels.framingFrom) {
    return { level: "framing", label: "Cadrage à consolider" };
  }

  return { level: "exploration", label: "Projet en exploration" };
}

function getTimelineScore(timeline: string) {
  const points = SCORE_RULES.timeline.points as Record<string, number>;
  return points[timeline] ?? 5;
}

function getLegalClarityScore(legalForm: string) {
  if (legalForm === "undecided") return SCORE_RULES.legalClarity.undecided;
  if (legalForm === "other") return SCORE_RULES.legalClarity.other;
  return SCORE_RULES.legalClarity.defined;
}

function getNeedsScore(input: NormalizedInput) {
  const count = Math.min(getDefinedNeedCount(input), 4);
  return SCORE_RULES.needs.pointsByDefinedNeedCount[count] ?? 6;
}

function getActivityScore(activity: string) {
  if (activity.length >= SCORE_RULES.activity.comprehensiveFromCharacters) {
    return SCORE_RULES.activity.comprehensive;
  }

  if (activity.length >= SCORE_RULES.activity.detailedFromCharacters) {
    return SCORE_RULES.activity.detailed;
  }

  return SCORE_RULES.activity.short;
}

/** Calcule un indice de maturité et de clarté compris entre 0 et 100. */
export function calculateReadinessScore(input: AnalysisInput): ReadinessScore {
  const normalized = normalizeInput(input);
  const components = [
    {
      key: "maturity" as const,
      label: "Maturité du projet",
      points: SCORE_RULES.maturity.points[normalized.stage],
      maximum: SCORE_RULES.maturity.maximum,
    },
    {
      key: "legalClarity" as const,
      label: "Clarté juridique",
      points: getLegalClarityScore(normalized.legalForm),
      maximum: SCORE_RULES.legalClarity.maximum,
    },
    {
      key: "timeline" as const,
      label: "Horizon de décision",
      points: getTimelineScore(normalized.timeline),
      maximum: SCORE_RULES.timeline.maximum,
    },
    {
      key: "needs" as const,
      label: "Précision des besoins",
      points: getNeedsScore(normalized),
      maximum: SCORE_RULES.needs.maximum,
    },
    {
      key: "activity" as const,
      label: "Description de l’activité",
      points: getActivityScore(normalized.activity),
      maximum: SCORE_RULES.activity.maximum,
    },
  ];
  const value = components.reduce((total, component) => total + component.points, 0);
  const level = getScoreLevel(value);
  const reasons = components
    .map((component) => ({
      component,
      ratio: component.points / component.maximum,
    }))
    .sort((left, right) => right.ratio - left.ratio)
    .slice(0, 2)
    .map(
      ({ component }) =>
        `${component.label} : ${component.points}/${component.maximum} points.`,
    );

  return {
    value,
    maximum: 100,
    ...level,
    components,
    reasons,
  };
}

function alternative(code: LegalFormCode, reason: string): LegalFormAlternative {
  return { code, label: LEGAL_FORM_LABELS[code], reason };
}

function currentLegalFormRecommendation(input: NormalizedInput): LegalFormRecommendation {
  const knownForm = input.legalForm as LegalFormCode;

  if (knownForm === "other" || !LEGAL_FORM_LABELS[knownForm]) {
    return {
      code: "expert-review",
      label: "Revue personnalisée de la structure actuelle",
      confidence: "low",
      reasons: [
        "L’entreprise existe déjà, mais sa forme actuelle ne permet pas une recommandation automatique fiable.",
        "Un changement de forme doit tenir compte des actifs, contrats et conséquences fiscales existants.",
      ],
      alternatives: [],
    };
  }

  return {
    code: knownForm,
    label: `Maintenir la forme actuelle (${LEGAL_FORM_LABELS[knownForm]})`,
    confidence: "medium",
    reasons: [
      "L’entreprise est déjà active : le moteur privilégie la continuité tant qu’aucun motif de transformation n’est établi.",
      "La structure doit néanmoins être revue avec les objectifs, les risques et la fiscalité actuels.",
    ],
    alternatives: [],
  };
}

/** Recommande une structure indicative sans interpréter librement le texte d’activité. */
export function recommendLegalForm(input: AnalysisInput): LegalFormRecommendation {
  const normalized = normalizeInput(input);

  if (normalized.stage === "active") {
    return currentLegalFormRecommendation(normalized);
  }

  const solo = normalized.teamSize === "1";
  const severalFounders = ["2", "3", "4+"].includes(normalized.teamSize);
  const largeFoundingTeam = ["3", "4+"].includes(normalized.teamSize);
  const financingNeed = hasService(normalized, "business-plan");
  const employerNeed = hasService(normalized, "insurance");

  if (normalized.legalForm === "sa") {
    return {
      code: "sa",
      label: LEGAL_FORM_LABELS.sa,
      confidence: largeFoundingTeam && financingNeed ? "high" : "medium",
      reasons: [
        "La SA est la forme déjà envisagée dans les réponses.",
        largeFoundingTeam && financingNeed
          ? "L’équipe fondatrice et le besoin de financement renforcent la pertinence d’une structure orientée investisseurs."
          : "Le capital, la gouvernance et les besoins d’investissement doivent encore confirmer ce choix.",
      ],
      alternatives: [
        alternative(
          "sarl",
          "Moins de capital requis et administration généralement plus légère.",
        ),
      ],
    };
  }

  if (normalized.legalForm === "individual" && solo) {
    return {
      code: "individual",
      label: LEGAL_FORM_LABELS.individual,
      confidence: "high",
      reasons: [
        "Le projet est porté par une seule personne.",
        "La raison individuelle offre un démarrage simple sans capital social obligatoire.",
      ],
      alternatives: [
        alternative(
          "sarl",
          "À considérer si la limitation de responsabilité devient prioritaire.",
        ),
      ],
    };
  }

  if (
    normalized.legalForm === "sarl" ||
    ((severalFounders || employerNeed) && !(largeFoundingTeam && financingNeed))
  ) {
    return {
      code: "sarl",
      label: LEGAL_FORM_LABELS.sarl,
      confidence: normalized.legalForm === "sarl" || severalFounders ? "high" : "medium",
      reasons: [
        normalized.legalForm === "sarl"
          ? "La Sàrl est la forme déjà envisagée dans les réponses."
          : "La présence de plusieurs fondateurs ou de besoins employeur favorise une structure séparée.",
        "La Sàrl combine responsabilité limitée et cadre adapté à une PME suisse.",
      ],
      alternatives: [
        alternative(
          "sa",
          "À comparer si une levée de fonds ou une gouvernance plus structurée est prévue.",
        ),
      ],
    };
  }

  if (largeFoundingTeam && financingNeed) {
    return {
      code: "sa",
      label: LEGAL_FORM_LABELS.sa,
      confidence: "medium",
      reasons: [
        "Le projet réunit au moins trois fondateurs et exprime un besoin de financement.",
        "La SA facilite généralement une gouvernance et une ouverture du capital plus structurées.",
      ],
      alternatives: [
        alternative(
          "sarl",
          "Alternative moins capitalistique pour démarrer entre associés.",
        ),
      ],
    };
  }

  return {
    code: "individual",
    label: LEGAL_FORM_LABELS.individual,
    confidence: "medium",
    reasons: [
      "Le projet est porté seul et aucun besoin de financement ou d’employeur n’est encore identifié.",
      "La structure la plus légère est privilégiée pour tester l’activité.",
    ],
    alternatives: [
      alternative(
        "sarl",
        "À comparer pour mieux séparer les patrimoines privé et professionnel.",
      ),
    ],
  };
}

function addRange(left: CostRange, right: CostRange): CostRange {
  return [left[0] + right[0], left[1] + right[1]];
}

function sumSelectedRanges(
  services: string[],
  ranges: Record<string, CostRange>,
): CostRange {
  return services.reduce<CostRange>(
    (total, service) => addRange(total, ranges[service] ?? [0, 0]),
    [0, 0],
  );
}

function roundToNearest50(value: number) {
  return Math.round(value / 50) * 50;
}

function toMoneyRange(range: CostRange): MoneyRange {
  return {
    currency: "CHF",
    min: roundToNearest50(range[0]),
    max: roundToNearest50(range[1]),
  };
}

function getBudgetLegalForm(
  input: NormalizedInput,
  recommendation: LegalFormRecommendation,
): LegalFormCode {
  if (recommendation.code !== "expert-review") return recommendation.code;
  return input.legalForm === "other" ? "other" : "sarl";
}

function getCapitalRequirement(code: RecommendationCode): CapitalRequirement | null {
  if (code === "sarl") {
    return {
      minimumCapital: 20_000,
      minimumPaidIn: 20_000,
      note: "Le capital social n’est pas un honoraire : il reste un actif de la société après constitution.",
    };
  }

  if (code === "sa") {
    return {
      minimumCapital: 100_000,
      minimumPaidIn: 50_000,
      note: "Au moins CHF 50’000 doivent être libérés ; le capital reste un actif de la société.",
    };
  }

  return null;
}

/** Estime les frais de mise en place et, si pertinent, une fourchette mensuelle. */
export function estimateBudget(
  input: AnalysisInput,
  recommendation = recommendLegalForm(input),
): BudgetEstimate {
  const normalized = normalizeInput(input);
  const active = normalized.stage === "active";
  const legalForm = getBudgetLegalForm(normalized, recommendation);
  const creationForm = CORPORATE_FORMS.has(recommendation.code)
    ? (recommendation.code as "sarl" | "sa")
    : "individual";
  const base = active
    ? ACTIVE_BASE_BUDGET[legalForm]
    : CREATION_BASE_BUDGET[creationForm];
  const setupServices = sumSelectedRanges(
    normalized.services,
    active ? ACTIVE_SERVICE_SETUP_BUDGET : CREATION_SERVICE_SETUP_BUDGET,
  );
  const setupTeam = active
    ? (ACTIVE_TEAM_SETUP_BUDGET[normalized.teamSize] ?? [0, 0])
    : (CREATION_TEAM_SETUP_BUDGET[normalized.teamSize] ?? [0, 0]);
  const setup = addRange(addRange(base, setupServices), setupTeam);
  const monthlyServices = sumSelectedRanges(
    normalized.services,
    active ? ACTIVE_SERVICE_MONTHLY_BUDGET : CREATION_SERVICE_MONTHLY_BUDGET,
  );
  const hasRecurringService = monthlyServices[1] > 0;
  const monthlyTeam = hasRecurringService
    ? active
      ? (ACTIVE_TEAM_MONTHLY_BUDGET[normalized.teamSize] ?? [0, 0])
      : (CREATION_TEAM_MONTHLY_BUDGET[normalized.teamSize] ?? [0, 0])
    : ([0, 0] as const);
  const recurringMonthly = addRange(monthlyServices, monthlyTeam);

  return {
    setup: toMoneyRange(setup),
    recurringMonthly: hasRecurringService ? toMoneyRange(recurringMonthly) : null,
    capitalRequirement: active ? null : getCapitalRequirement(recommendation.code),
    assumptions: [
      "Montants hors TVA, arrondis aux CHF 50 les plus proches.",
      active
        ? "L’estimation couvre la reprise du dossier et les prestations sélectionnées."
        : "L’estimation couvre la préparation et la constitution, hors capital social.",
      "Le prix final dépend du volume réel de pièces, des opérations et du prestataire choisi.",
    ],
  };
}

function creationTimelineForm(code: RecommendationCode): "individual" | "sarl" | "sa" {
  if (code === "sarl" || code === "sa") return code;
  return "individual";
}

/** Estime un délai opérationnel en semaines, sans promettre un délai administratif. */
export function estimateTimeline(
  input: AnalysisInput,
  recommendation = recommendLegalForm(input),
): TimelineEstimate {
  const normalized = normalizeInput(input);
  const active = normalized.stage === "active";
  let range: CostRange = active
    ? [1, 3]
    : CREATION_BASE_TIMELINE[creationTimelineForm(recommendation.code)];
  const assumptions: string[] = [];

  if (normalized.stage === "idea") {
    range = addRange(range, [2, 4]);
    assumptions.push(
      "Deux à quatre semaines de cadrage sont ajoutées pour un projet au stade de l’idée.",
    );
  }

  if (hasService(normalized, "business-plan")) {
    range = addRange(range, [2, 4]);
    assumptions.push("La préparation du business plan ajoute deux à quatre semaines.");
  }

  if (normalized.services.length >= 5) {
    range = addRange(range, [1, 2]);
    assumptions.push(
      "Un périmètre d’au moins cinq services ajoute une phase de coordination.",
    );
  }

  if (active && hasService(normalized, "digital")) {
    range = addRange(range, [1, 3]);
    assumptions.push("La migration ou digitalisation ajoute une à trois semaines.");
  }

  if (["4+", "21+"].includes(normalized.teamSize)) {
    range = addRange(range, [1, 2]);
    assumptions.push(
      "La taille de l’équipe ajoute une phase de collecte et de contrôle.",
    );
  }

  if (assumptions.length === 0) {
    assumptions.push("Le dossier est supposé complet et les interlocuteurs disponibles.");
  }

  return {
    minWeeks: range[0],
    maxWeeks: range[1],
    label: `${range[0]} à ${range[1]} semaines`,
    assumptions,
  };
}

function document(
  id: string,
  label: string,
  category: DocumentCategory,
  reason: string,
  required = true,
): RequiredDocument {
  return { id, label, category, required, reason };
}

function uniqueDocuments(documents: RequiredDocument[]) {
  return documents.filter(
    (candidate, index, collection) =>
      collection.findIndex((item) => item.id === candidate.id) === index,
  );
}

/** Produit une checklist documentaire conditionnelle et dédupliquée. */
export function listRequiredDocuments(
  input: AnalysisInput,
  recommendation = recommendLegalForm(input),
): RequiredDocument[] {
  const normalized = normalizeInput(input);
  const active = normalized.stage === "active";
  const documents: RequiredDocument[] = active
    ? [
        document(
          "registry-extract",
          "Extrait récent du registre du commerce",
          "company",
          "Identifie officiellement la structure et les personnes autorisées.",
        ),
        document(
          "annual-accounts",
          "Derniers comptes annuels et balance récente",
          "finance",
          "Permet d’évaluer la situation et de reprendre le dossier.",
        ),
        document(
          "accounting-export",
          "Export comptable, plan comptable et pièces ouvertes",
          "finance",
          "Nécessaire à une transition fiable entre prestataires.",
        ),
        document(
          "current-contracts",
          "Contrats et mandats administratifs en cours",
          "company",
          "Clarifie les responsabilités et échéances existantes.",
        ),
      ]
    : [
        document(
          "identity",
          "Pièce d’identité valide de chaque fondateur",
          "identity",
          "Requise pour identifier les fondateurs et préparer les actes.",
        ),
        document(
          "domicile",
          `Justificatif du siège ou de la domiciliation dans le canton de ${normalized.canton}`,
          "company",
          "Confirme l’adresse juridique de l’entreprise.",
        ),
        document(
          "company-name",
          "Deux ou trois variantes de raison sociale",
          "company",
          "Permet de vérifier la disponibilité du nom.",
        ),
        document(
          "business-purpose",
          "Description précise du but et des activités",
          "company",
          "Sert à rédiger le but statutaire et cadrer les inscriptions.",
        ),
      ];

  if (!active && CORPORATE_FORMS.has(recommendation.code)) {
    documents.push(
      document(
        "founders-allocation",
        "Liste des associés ou actionnaires et répartition du capital",
        "company",
        "Définit la propriété et les droits économiques.",
      ),
      document(
        "articles",
        "Projet de statuts",
        "company",
        "Document constitutif requis pour une Sàrl ou une SA.",
      ),
      document(
        "capital-deposit",
        "Attestation de consignation du capital",
        "finance",
        "Prouve la libération du capital avant la constitution.",
      ),
      document(
        "signatures",
        "Signatures légalisées des personnes autorisées",
        "identity",
        "Requises pour l’inscription au registre du commerce.",
      ),
    );
  }

  if (!active && recommendation.code === "individual") {
    documents.push(
      document(
        "independence-proof",
        "Preuves d’activité indépendante pour l’AVS",
        "employment",
        "Contrats, offres ou factures aident la caisse AVS à reconnaître le statut.",
      ),
      document(
        "commercial-register-request",
        "Demande d’inscription au registre du commerce",
        "company",
        "Notamment obligatoire lorsque l’activité est exploitée en la forme commerciale et que le chiffre d’affaires annuel dépasse CHF 100’000.",
        false,
      ),
    );
  }

  if (hasService(normalized, "business-plan")) {
    documents.push(
      document(
        "business-plan-data",
        "Hypothèses commerciales et prévisions financières",
        "finance",
        "Alimente le business plan, le budget et le besoin de financement.",
      ),
    );
  }

  if (hasService(normalized, "tax")) {
    documents.push(
      document(
        "tax-records",
        active
          ? "Dernières déclarations et décisions fiscales"
          : "Dernière taxation privée",
        "tax",
        "Permet d’identifier les obligations et points fiscaux à traiter.",
      ),
    );
  }

  if (hasService(normalized, "payroll") || hasService(normalized, "insurance")) {
    documents.push(
      document(
        "employment-data",
        "Contrats, salaires et données des collaborateurs",
        "employment",
        "Nécessaires pour les salaires et assurances sociales.",
      ),
    );
  }

  if (active && (hasService(normalized, "vat") || hasService(normalized, "accounting"))) {
    documents.push(
      document(
        "vat-records",
        "Derniers décomptes TVA et concordances",
        "tax",
        "Sécurise la reprise des obligations TVA.",
      ),
    );
  }

  return uniqueDocuments(documents);
}

function withOrder(steps: Omit<NextStep, "order">[]): NextStep[] {
  return steps.map((step, index) => ({ ...step, order: index + 1 }));
}

/** Construit un plan d’action ordonné à partir des mêmes règles de domaine. */
export function buildNextSteps(
  input: AnalysisInput,
  recommendation = recommendLegalForm(input),
): NextStep[] {
  const normalized = normalizeInput(input);

  if (normalized.stage === "active") {
    return withOrder([
      {
        title: "Auditer la situation actuelle",
        description:
          "Lister les échéances, irritants et responsabilités du mandat existant avant tout transfert.",
        priority: "now",
      },
      {
        title: "Préparer le dossier de reprise",
        description:
          "Rassembler les comptes, exports, déclarations et contrats nécessaires à une transition sans rupture.",
        priority: "now",
      },
      {
        title: "Valider la structure juridique",
        description:
          recommendation.code === "expert-review"
            ? "Faire analyser la structure actuelle avant de confirmer son maintien ou une transformation."
            : `Confirmer que la ${LEGAL_FORM_LABELS[recommendation.code]} reste adaptée aux objectifs de l’entreprise.`,
        priority: "next",
      },
      {
        title: "Comparer des fiduciaires adaptées",
        description: `Rechercher des experts actifs dans le canton de ${normalized.canton} et compétents sur les besoins sélectionnés.`,
        priority: "next",
      },
      {
        title: "Organiser le transfert du mandat",
        description:
          "Fixer les accès, responsabilités, échéances et contrôles des premières semaines.",
        priority: "later",
      },
    ]);
  }

  const steps: Omit<NextStep, "order">[] = [
    {
      title: "Confirmer la forme juridique",
      description: `Comparer la recommandation ${recommendation.label} avec la responsabilité, le capital et les objectifs de financement.`,
      priority: "now",
    },
    {
      title: "Valider le nom et le siège",
      description: `Contrôler la raison sociale et sécuriser une adresse dans le canton de ${normalized.canton}.`,
      priority: "now",
    },
    {
      title: "Constituer le dossier",
      description:
        "Rassembler les documents requis et préciser le but, les fondateurs et la répartition des rôles.",
      priority: "next",
    },
  ];

  if (CORPORATE_FORMS.has(recommendation.code)) {
    steps.push({
      title: "Déposer le capital et préparer les actes",
      description:
        "Ouvrir le compte de consignation, finaliser les statuts puis organiser la constitution et l’inscription.",
      priority: "next",
    });
  } else {
    steps.push({
      title: "Faire reconnaître l’activité indépendante",
      description:
        "Préparer les preuves d’activité et l’affiliation AVS, puis vérifier le besoin d’inscription au registre du commerce.",
      priority: "next",
    });
  }

  steps.push(
    {
      title: "Choisir la fiduciaire",
      description:
        "Comparer le périmètre, les honoraires, les outils et les responsabilités avant de signer le mandat.",
      priority: "next",
    },
    {
      title: "Mettre en place l’administration",
      description:
        "Configurer comptabilité, fiscalité, assurances et salaires selon les besoins sélectionnés.",
      priority: "later",
    },
  );

  return withOrder(steps);
}

/** Exécute tout le moteur sans accès au réseau, à l’horloge ou à un état externe. */
export function analyzeQuestionnaire(input: AnalysisInput): QuestionnaireAnalysis {
  const recommendedLegalForm = recommendLegalForm(input);

  return {
    rulesVersion: ANALYSIS_RULES_VERSION,
    score: calculateReadinessScore(input),
    recommendedLegalForm,
    budget: estimateBudget(input, recommendedLegalForm),
    timeline: estimateTimeline(input, recommendedLegalForm),
    documents: listRequiredDocuments(input, recommendedLegalForm),
    nextSteps: buildNextSteps(input, recommendedLegalForm),
    disclaimer: ANALYSIS_DISCLAIMER,
  };
}

export type { ScoreLevel };
