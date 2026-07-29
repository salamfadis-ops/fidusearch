import { CANTONS } from "@/data/cantons";
import { getVisibleQuestionIds } from "@/lib/diagnostic/ruleEngine";
import type {
  ProjectStage,
  QuestionnaireAnswers,
  QuestionnaireQuestion,
  QuestionOption,
} from "@/types/questionnaire";

const cantons: QuestionOption[] = CANTONS.map((canton) => ({
  value: canton.label,
  label: canton.label,
}));

const legalFormsForCreation: QuestionOption[] = [
  {
    value: "sarl",
    label: "Sàrl",
    description: "Capital dès CHF 20’000 et responsabilité limitée.",
    badge: "Fréquent",
  },
  {
    value: "sa",
    label: "SA",
    description: "Structure adaptée aux projets ambitieux et aux investisseurs.",
  },
  {
    value: "individual",
    label: "Raison individuelle",
    description: "Simple à lancer pour exercer seul et tester son activité.",
  },
  {
    value: "undecided",
    label: "Je ne sais pas encore",
    description: "Nous vous aiderons à comparer les options sans jargon.",
  },
];

const existingLegalForms: QuestionOption[] = [
  ...legalFormsForCreation.filter((option) => option.value !== "undecided"),
  {
    value: "association",
    label: "Association ou fondation",
    description: "Organisation à but idéal ou structure patrimoniale.",
  },
  {
    value: "other",
    label: "Autre forme",
    description: "Société en nom collectif, succursale ou autre structure.",
  },
];

const creationServices: QuestionOption[] = [
  { value: "incorporation", label: "Création de l’entreprise" },
  { value: "legal-form", label: "Choix de la forme juridique" },
  { value: "business-plan", label: "Business plan et financement" },
  { value: "accounting", label: "Comptabilité et TVA" },
  { value: "tax", label: "Fiscalité" },
  { value: "insurance", label: "Salaires et assurances sociales" },
  { value: "guidance", label: "Je veux être guidé de A à Z" },
];

const activeServices: QuestionOption[] = [
  { value: "accounting", label: "Comptabilité et bouclement" },
  { value: "tax", label: "Fiscalité et optimisation" },
  { value: "payroll", label: "Salaires et assurances sociales" },
  { value: "vat", label: "TVA" },
  { value: "digital", label: "Digitalisation administrative" },
  { value: "advisory", label: "Conseil de gestion" },
  { value: "guidance", label: "Je ne sais pas encore" },
];

function isActive(stage?: ProjectStage) {
  return stage === "active";
}

function buildQuestions(answers: QuestionnaireAnswers): QuestionnaireQuestion[] {
  const active = isActive(answers.stage);

  return [
    {
      id: "stage",
      type: "single",
      eyebrow: "Votre projet",
      title: "Où en est votre projet aujourd’hui ?",
      description:
        "Une réponse suffit pour adapter les prochaines questions à votre situation.",
      autoAdvance: true,
      options: [
        {
          value: "idea",
          label: "J’explore mon idée",
          description: "Je veux clarifier les coûts, les étapes et les options.",
        },
        {
          value: "ready",
          label: "Je suis prêt à créer",
          description: "Mon projet est défini et je souhaite passer à l’action.",
          badge: "Le plus choisi",
        },
        {
          value: "active",
          label: "Mon entreprise existe déjà",
          description: "Je cherche une fiduciaire ou un meilleur accompagnement.",
        },
      ],
    },
    {
      id: "canton",
      type: "select",
      eyebrow: "Localisation",
      title: active
        ? "Dans quel canton votre entreprise est-elle basée ?"
        : "Dans quel canton souhaitez-vous vous établir ?",
      description:
        "Le canton influence les démarches, la fiscalité et les experts disponibles.",
      placeholder: "Sélectionner un canton",
      options: cantons,
    },
    {
      id: "activityDomain",
      type: "single",
      eyebrow: "Domaine",
      title: "Quel domaine décrit le mieux votre activité ?",
      description:
        "Ce choix active uniquement les questions et points de vigilance pertinents.",
      autoAdvance: true,
      options: [
        { value: "artisan", label: "Artisanat" },
        { value: "commerce", label: "Commerce" },
        { value: "regulated", label: "Activité potentiellement réglementée" },
        { value: "services", label: "Services" },
        { value: "other", label: "Autre domaine" },
      ],
    },
    {
      id: "legalForm",
      type: "single",
      eyebrow: "Structure",
      title: active
        ? "Quelle est la forme juridique actuelle ?"
        : "Quelle forme juridique envisagez-vous ?",
      description: active
        ? "Cette information nous aide à identifier les compétences fiduciaires pertinentes."
        : "Aucun souci si vous hésitez : votre diagnostic pourra justement vous orienter.",
      autoAdvance: true,
      options: active ? existingLegalForms : legalFormsForCreation,
    },
    {
      id: "activity",
      type: "textarea",
      eyebrow: "Activité",
      title: active
        ? "Que fait votre entreprise, concrètement ?"
        : "Quelle activité souhaitez-vous lancer ?",
      description:
        "Deux ou trois phrases simples nous permettent déjà de mieux cadrer vos besoins.",
      placeholder: active
        ? "Ex. Nous exploitons une agence digitale à Lausanne et travaillons avec des PME…"
        : "Ex. Je souhaite ouvrir un cabinet de conseil pour accompagner les PME romandes…",
      hint: "Évitez les informations confidentielles. 500 caractères maximum.",
      maxLength: 500,
    },
    {
      id: "plansEmployees",
      type: "single",
      eyebrow: "Emploi",
      title: "Prévoyez-vous d’engager des collaborateurs ?",
      description:
        "Cette réponse permet d’anticiper les sujets administratifs liés au rôle d’employeur.",
      autoAdvance: true,
      options: [
        { value: "yes", label: "Oui" },
        { value: "no", label: "Non" },
        { value: "later", label: "Peut-être plus tard" },
      ],
    },
    {
      id: "salesScope",
      type: "single",
      eyebrow: "Marchés",
      title: "Où prévoyez-vous de vendre ?",
      description:
        "Le périmètre des ventes oriente les vérifications administratives à prévoir.",
      autoAdvance: true,
      options: [
        { value: "switzerland", label: "Uniquement en Suisse" },
        { value: "international", label: "En Suisse et à l’étranger" },
        { value: "unknown", label: "Je ne sais pas encore" },
      ],
    },
    {
      id: "permitsStatus",
      type: "single",
      eyebrow: "Autorisations",
      title: "Où en sont les autorisations nécessaires ?",
      description:
        "Le moteur signalera les vérifications à effectuer sans présumer du cadre applicable.",
      autoAdvance: true,
      options: [
        { value: "obtained", label: "Elles sont obtenues" },
        { value: "in-progress", label: "Les démarches sont en cours" },
        { value: "not-obtained", label: "Elles ne sont pas encore obtenues" },
        { value: "unknown", label: "Je ne sais pas encore" },
      ],
    },
    {
      id: "employmentStatus",
      type: "single",
      eyebrow: "Situation actuelle",
      title: "Quelle est votre situation professionnelle aujourd’hui ?",
      description:
        "Cette information aide à identifier les contraintes de transition éventuelles.",
      autoAdvance: true,
      options: [
        { value: "salaried", label: "Je suis salarié" },
        { value: "independent", label: "Je suis déjà indépendant" },
        { value: "other", label: "Autre situation" },
      ],
    },
    {
      id: "keepEmployment",
      type: "single",
      eyebrow: "Transition",
      title: "Conserverez-vous votre emploi pendant le lancement ?",
      description:
        "La réponse permettra de prévoir les vérifications contractuelles et le calendrier adapté.",
      autoAdvance: true,
      options: [
        { value: "yes", label: "Oui" },
        { value: "no", label: "Non" },
        { value: "undecided", label: "Je n’ai pas encore décidé" },
      ],
    },
    {
      id: "teamSize",
      type: "single",
      eyebrow: "Équipe",
      title: active
        ? "Combien de personnes travaillent dans l’entreprise ?"
        : "Combien de personnes porteront le projet ?",
      description: active
        ? "Incluez-vous dans l’effectif afin d’obtenir une estimation cohérente."
        : "Cela permet d’anticiper les rôles, salaires et assurances sociales.",
      autoAdvance: true,
      options: active
        ? [
            { value: "solo", label: "Moi uniquement" },
            { value: "2-5", label: "2 à 5 personnes" },
            { value: "6-20", label: "6 à 20 personnes" },
            { value: "21+", label: "Plus de 20 personnes" },
          ]
        : [
            { value: "1", label: "Je me lance seul" },
            { value: "2", label: "Nous sommes 2" },
            { value: "3", label: "Nous sommes 3" },
            { value: "4+", label: "Nous sommes 4 ou plus" },
          ],
    },
    {
      id: "services",
      type: "multi",
      eyebrow: "Besoins",
      title: active
        ? "Sur quels sujets souhaitez-vous être accompagné ?"
        : "De quel accompagnement pensez-vous avoir besoin ?",
      description:
        "Vous pouvez sélectionner plusieurs réponses. Une seule suffit pour continuer.",
      options: active ? activeServices : creationServices,
    },
    {
      id: "timeline",
      type: "single",
      eyebrow: "Calendrier",
      title: active
        ? "Quand souhaitez-vous mettre en place cet accompagnement ?"
        : "Quand souhaitez-vous avancer sur votre création ?",
      description: "Une indication approximative suffit, elle ne vous engage à rien.",
      autoAdvance: true,
      options: active
        ? [
            { value: "now", label: "Dès que possible" },
            { value: "1-month", label: "Dans le mois" },
            { value: "1-3-months", label: "Dans 1 à 3 mois" },
            { value: "exploring", label: "Je compare les options" },
          ]
        : [
            { value: "0-30-days", label: "Dans les 30 jours" },
            { value: "1-3-months", label: "Dans 1 à 3 mois" },
            { value: "3-6-months", label: "Dans 3 à 6 mois" },
            { value: "exploring", label: "Je prépare encore mon projet" },
          ],
    },
    {
      id: "contact",
      type: "contact",
      eyebrow: "Dernière étape",
      title: "À qui devons-nous préparer le rapport complet ?",
      description:
        "Cette dernière étape débloque votre analyse personnalisée et prépare la future remise de vos livrables.",
      unlockBenefits: [
        "Rapport personnalisé imprimable en PDF",
        "Checklist de documents interactive",
        "Feuille de route priorisée",
        "Mise en relation avec une fiduciaire adaptée",
      ],
      firstNameLabel: "Prénom",
      firstNamePlaceholder: "Votre prénom",
      emailLabel: "Adresse e-mail professionnelle",
      emailPlaceholder: "vous@entreprise.ch",
      privacyNote:
        "Pour cette version, rien n’est envoyé : vos réponses restent uniquement dans cette session et disparaissent à la fermeture de la page.",
    },
  ];
}

export function getVisibleQuestions(answers: QuestionnaireAnswers) {
  const visibleIds = new Set(getVisibleQuestionIds(answers));
  return buildQuestions(answers).filter((question) => visibleIds.has(question.id));
}

export function getQuestionCount(answers: QuestionnaireAnswers) {
  return getVisibleQuestions(answers).length;
}

export function getQuestion(
  step: number,
  answers: QuestionnaireAnswers,
): QuestionnaireQuestion {
  const question = getVisibleQuestions(answers)[step];

  if (!question) {
    throw new RangeError(`Étape de questionnaire inconnue : ${step}`);
  }

  return question;
}

export const questionnaireContent = {
  page: {
    badge: "Diagnostic gratuit · 3 minutes",
    title: "Votre feuille de route commence ici.",
    description:
      "Répondez à quelques questions ciblées pour préciser votre projet et préparer votre mise en relation.",
    reassurance: ["Sans engagement", "Réponses modifiables", "Aucun appel commercial"],
  },
  navigation: {
    back: "Retour",
    continue: "Continuer",
    finish: "Générer mon analyse personnalisée",
    finishing: "Préparation…",
    stepLabel: (step: number, total: number) => `Étape ${step} sur ${total}`,
    progressLabel: "Progression du diagnostic",
    autoAdvance: "La prochaine question s’affiche automatiquement.",
  },
  completion: {
    eyebrow: "Diagnostic complété",
    title: "Merci, votre projet est maintenant bien cadré.",
    description:
      "Vos réponses sont prêtes dans cette session. Aucune donnée n’a été envoyée ni enregistrée.",
    highlights: [
      "Votre contexte est structuré",
      "Vos besoins sont priorisés",
      "Le dossier est prêt pour une future API",
    ],
    review: "Revoir mes réponses",
    restart: "Recommencer",
  },
  errors: {
    submission:
      "La préparation du diagnostic a rencontré un problème. Réessayez dans un instant.",
  },
} as const;
