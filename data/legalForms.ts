import type { LegalFormDefinition } from "../types/knowledge";

export const LEGAL_FORMS: readonly LegalFormDefinition[] = [
  {
    id: "individual",
    label: "Entreprise individuelle",
    description:
      "Structure sans personnalité juridique distincte, portée par une seule personne physique.",
    advantages: [
      "Aucun capital minimum légal.",
      "Création et gouvernance relativement simples.",
      "Décisions directement prises par la personne titulaire.",
    ],
    disadvantages: [
      "Responsabilité personnelle illimitée sur la fortune privée.",
      "La raison de commerce doit contenir le nom de famille.",
      "Financement en fonds propres limité à une personne titulaire.",
    ],
    capital: {
      currency: "CHF",
      minimum: 0,
      minimumPaidIn: 0,
      description: "Aucun capital constitutif minimum n’est exigé.",
    },
    liability:
      "La personne titulaire répond des engagements de l’entreprise sur sa fortune commerciale et privée.",
    accounting:
      "Comptabilité simplifiée sous le seuil légal applicable ; comptabilité et présentation des comptes selon le CO dès CHF 500’000 de chiffre d’affaires annuel.",
    commercialRegister:
      "Inscription obligatoire lorsque l’activité est exploitée en la forme commerciale et atteint le seuil légal ; une analyse du cas reste nécessaire.",
    useCases: [
      "Activité exercée seul avec une organisation simple.",
      "Projet dont le risque financier personnel est maîtrisé.",
      "Lancement progressif sans besoin immédiat d’investisseurs.",
    ],
    recommendationRules: [
      {
        id: "individual-selected",
        condition: { field: "legalForm", operator: "equals", value: "individual" },
        points: 30,
        reason: "Cette forme est déjà envisagée dans les réponses.",
      },
      {
        id: "individual-solo",
        condition: { field: "teamSize", operator: "in", value: ["1", "solo"] },
        points: 8,
        reason: "Le projet est porté par une seule personne.",
      },
      {
        id: "individual-domain",
        condition: {
          field: "activityDomain",
          operator: "in",
          value: ["artisan", "services"],
        },
        points: 3,
        reason:
          "Le domaine peut se prêter à un démarrage individuel, sous réserve des risques.",
      },
      {
        id: "individual-no-employees",
        condition: { field: "plansEmployees", operator: "equals", value: "no" },
        points: 3,
        reason: "Aucun engagement de personnel n’est prévu à ce stade.",
      },
      {
        id: "individual-multiple-people",
        condition: { field: "hasMultiplePeople", operator: "equals", value: true },
        points: -12,
        reason: "La présence de plusieurs porteurs rend cette forme moins adaptée.",
      },
      {
        id: "individual-employer",
        condition: { field: "hasEmployees", operator: "equals", value: true },
        points: -5,
        reason: "Le rôle d’employeur augmente l’exposition et la charge administrative.",
      },
      {
        id: "individual-regulated",
        condition: { field: "isRegulated", operator: "equals", value: true },
        points: -6,
        reason:
          "Une activité réglementée nécessite une comparaison renforcée de la responsabilité.",
      },
    ],
    sourceIds: ["seco-legal-individual"],
  },
  {
    id: "sarl",
    label: "Sàrl",
    description:
      "Société de capitaux à caractère personnel, adaptée à de nombreuses PME et entreprises familiales.",
    advantages: [
      "Responsabilité des associés limitée au capital social enregistré.",
      "Une seule personne suffit pour la constitution.",
      "Capital minimum inférieur à celui d’une SA.",
    ],
    disadvantages: [
      "Constitution par acte authentique et inscription au registre du commerce.",
      "Organes, capital et parts sociales publiquement consultables.",
      "Charge de gestion et fiscalité distincte de la personne associée.",
    ],
    capital: {
      currency: "CHF",
      minimum: 20_000,
      minimumPaidIn: 20_000,
      description: "Capital social minimum de CHF 20’000, entièrement libéré.",
    },
    liability:
      "La société répond sur sa fortune ; la responsabilité des associés est limitée à leur capital social enregistré, sous réserve de responsabilités personnelles particulières.",
    accounting:
      "Comptabilité et présentation des comptes obligatoires selon les règles du Code des obligations.",
    commercialRegister:
      "Inscription constitutive obligatoire ; la Sàrl acquiert la personnalité juridique lors de son inscription.",
    useCases: [
      "PME avec un ou plusieurs associés.",
      "Projet souhaitant séparer les patrimoines privé et professionnel.",
      "Activité comportant des engagements, du personnel ou un risque opérationnel significatif.",
    ],
    recommendationRules: [
      {
        id: "sarl-selected",
        condition: { field: "legalForm", operator: "equals", value: "sarl" },
        points: 30,
        reason: "Cette forme est déjà envisagée dans les réponses.",
      },
      {
        id: "sarl-open-choice",
        condition: { field: "legalForm", operator: "equals", value: "undecided" },
        points: 3,
        reason: "La structure reste ouverte et la Sàrl mérite une comparaison.",
      },
      {
        id: "sarl-multiple-people",
        condition: { field: "hasMultiplePeople", operator: "equals", value: true },
        points: 8,
        reason: "Plusieurs personnes participent au projet ou à son exploitation.",
      },
      {
        id: "sarl-employer",
        condition: { field: "hasEmployees", operator: "equals", value: true },
        points: 5,
        reason: "Le projet prévoit ou emploie du personnel.",
      },
      {
        id: "sarl-risk-domain",
        condition: {
          field: "activityDomain",
          operator: "in",
          value: ["artisan", "commerce", "regulated"],
        },
        points: 4,
        reason:
          "Le domaine comporte des engagements qui justifient d’étudier la séparation des patrimoines.",
      },
      {
        id: "sarl-international",
        condition: {
          field: "hasInternationalSales",
          operator: "equals",
          value: true,
        },
        points: 2,
        reason: "Les flux internationaux renforcent le besoin d’un cadre structuré.",
      },
    ],
    sourceIds: ["seco-legal-sarl", "seco-statutes"],
  },
  {
    id: "sa",
    label: "SA",
    description:
      "Société de capitaux adaptée aux besoins élevés en capital, à une gouvernance formalisée et à l’entrée d’investisseurs.",
    advantages: [
      "Séparation des patrimoines privé et social.",
      "Actions en principe plus facilement transférables que des parts sociales.",
      "Structure adaptée à l’ouverture du capital et à une gouvernance formalisée.",
    ],
    disadvantages: [
      "Capital minimum et coûts de constitution plus élevés.",
      "Gouvernance, organes et administration plus exigeants.",
      "Comptabilité complète et obligations propres à la personne morale.",
    ],
    capital: {
      currency: "CHF",
      minimum: 100_000,
      minimumPaidIn: 50_000,
      description:
        "Capital-actions minimum de CHF 100’000 ; au moins 20 % et dans tous les cas CHF 50’000 doivent être libérés.",
    },
    liability:
      "Seule la fortune sociale répond en principe des obligations ; les actionnaires sont tenus de libérer les actions souscrites.",
    accounting:
      "Comptabilité et présentation des comptes obligatoires selon les règles du Code des obligations.",
    commercialRegister:
      "Inscription constitutive obligatoire ; la SA existe juridiquement après son inscription.",
    useCases: [
      "Projet avec besoins importants en capital.",
      "Entrée planifiée d’investisseurs ou transfert futur de participations.",
      "Équipe ou organisation nécessitant une gouvernance formalisée.",
    ],
    recommendationRules: [
      {
        id: "sa-selected",
        condition: { field: "legalForm", operator: "equals", value: "sa" },
        points: 35,
        reason: "Cette forme est déjà envisagée dans les réponses.",
      },
      {
        id: "sa-large-team",
        condition: { field: "teamSize", operator: "in", value: ["4+", "21+"] },
        points: 10,
        reason: "La taille déclarée appelle une gouvernance plus formalisée.",
      },
      {
        id: "sa-medium-team",
        condition: { field: "teamSize", operator: "in", value: ["3", "6-20"] },
        points: 6,
        reason: "Une équipe déjà significative peut justifier l’étude d’une SA.",
      },
      {
        id: "sa-financing",
        condition: { field: "services", operator: "includes", value: "business-plan" },
        points: 8,
        reason:
          "Le besoin de financement déclaré rend la structure du capital importante.",
      },
      {
        id: "sa-international",
        condition: {
          field: "hasInternationalSales",
          operator: "equals",
          value: true,
        },
        points: 5,
        reason:
          "Une activité internationale peut nécessiter une structure et une gouvernance plus robustes.",
      },
    ],
    sourceIds: ["seco-legal-sa", "seco-statutes"],
  },
  {
    id: "association",
    label: "Association",
    description:
      "Personne morale destinée à poursuivre un but idéal et non un but lucratif distribué à ses membres.",
    advantages: [
      "Aucun capital constitutif minimum.",
      "Personnalité juridique indépendante.",
      "Responsabilité des membres en principe exclue, sauf disposition statutaire contraire.",
    ],
    disadvantages: [
      "Inadaptée à un projet visant principalement la distribution de profits.",
      "Statuts, assemblée constitutive et comité nécessaires.",
      "Inscription au registre du commerce obligatoire en cas d’activité commerciale exploitée selon l’usage commercial.",
    ],
    capital: {
      currency: "CHF",
      minimum: 0,
      minimumPaidIn: 0,
      description: "Aucun capital constitutif minimum n’est nécessaire.",
    },
    liability:
      "L’association répond sur sa fortune ; les membres ne sont en principe pas personnellement responsables, sauf règle statutaire contraire.",
    accounting:
      "La comptabilité dépend notamment de l’activité, de l’inscription au registre et des obligations légales applicables.",
    commercialRegister:
      "Inscription obligatoire lorsqu’une activité commerciale est exploitée selon l’usage commercial ; d’autres motifs légaux peuvent s’appliquer.",
    useCases: [
      "Projet collectif poursuivant un but idéal.",
      "Organisation sans distribution de bénéfices aux membres.",
      "Activité portée par au moins deux personnes avec une gouvernance associative.",
    ],
    recommendationRules: [
      {
        id: "association-selected",
        condition: { field: "legalForm", operator: "equals", value: "association" },
        points: 40,
        reason: "La structure actuelle déclarée est une association ou une fondation.",
      },
    ],
    sourceIds: ["seco-legal-association"],
  },
] as const;

export function findLegalForm(id: string) {
  return LEGAL_FORMS.find((legalForm) => legalForm.id === id);
}
