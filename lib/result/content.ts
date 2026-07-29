export const resultContent = {
  badge: "Diagnostic terminé · Analyse personnalisée",
  title: (firstName: string) => `${firstName}, voici l’analyse de votre projet.`,
  description:
    "Votre rapport transforme vos réponses en décisions concrètes, classées selon leur impact sur votre lancement.",
  summary: {
    eyebrow: "Résumé du projet",
    title: "Votre situation, telle que nous l’avons comprise",
    description:
      "Ces éléments pilotent le score, les obligations et l’ordre de votre feuille de route.",
    objective: "Objectif",
    activity: "Activité",
    canton: "Canton",
    legalForm: "Forme recommandée",
    timeline: "Lancement",
    declaredActivity: "Votre projet",
  },
  score: {
    eyebrow: "Niveau de préparation",
    title: "Score de maturité",
    description:
      "Il mesure la précision et la préparation de votre dossier, pas le potentiel de votre entreprise.",
    why: "Pourquoi ce score ?",
    improve: "Pour progresser",
    outOf: "sur 100",
  },
  map: {
    eyebrow: "Recommandation juridique",
    title: "La structure la plus cohérente à ce stade",
    legalForm: "Forme recommandée",
    budget: "Budget de mise en place",
    recurring: "Accompagnement mensuel",
    timeline: "Délai global estimé",
    capital: "Capital à libérer",
    noRecurring: "À définir avec l’expert",
    confidence: {
      low: "À confirmer",
      medium: "Confiance moyenne",
      high: "Confiance élevée",
    },
  },
  strengths: {
    eyebrow: "Points forts",
    title: "Les bases déjà solides",
    empty:
      "Vos premières réponses constituent une base exploitable pour structurer le projet.",
  },
  alerts: {
    eyebrow: "Points de vigilance",
    title: "Ce qui mérite votre attention",
    description:
      "Chaque alerte est issue de votre profil et indique le risque qu’elle permet d’éviter.",
    labels: {
      information: "Information",
      attention: "Attention",
      important: "Important",
      urgent: "Urgent",
    },
    risk: "Risque évité",
    empty: "Aucun point de vigilance prioritaire n’est déclenché par vos réponses.",
  },
  roadmap: {
    eyebrow: "Feuille de route",
    title: "Vos prochaines étapes, dans le bon ordre",
    description:
      "Les temps indiqués estiment l’effort ou le délai usuel de l’étape. Ils restent à confirmer selon l’autorité et votre dossier.",
    step: (order: number) => `Étape ${order}`,
    time: "Temps indicatif",
  },
  priorities: {
    labels: {
      urgent: "Urgent",
      important: "Important",
      optimization: "Optimisation",
    },
  },
  documents: {
    eyebrow: "Documents",
    title: "Préparez votre dossier sans rien oublier",
    description:
      "Cochez les éléments déjà disponibles. Cette progression reste uniquement dans la page.",
    progress: (completed: number, total: number) => `${completed} sur ${total} préparés`,
    required: "Prioritaire",
    conditional: "À préparer",
  },
  obligations: {
    eyebrow: "Obligations",
    title: "Les vérifications qui concernent votre profil",
    description:
      "Le caractère exact de chaque obligation doit être confirmé avec la profession, le canton et la forme retenue.",
  },
  recommendations: {
    eyebrow: "Recommandations",
    title: "Les décisions qui renforceront votre lancement",
    description:
      "Ces recommandations complètent les démarches obligatoires avec des actions adaptées à votre activité.",
  },
  item: {
    why: "Pourquoi cette action",
    risk: "Risque évité",
  },
  cta: {
    eyebrow: "Votre rapport est prêt",
    title: "Gardez votre feuille de route à portée de main.",
    description:
      "Téléchargez le rapport imprimable, puis faites valider les hypothèses importantes par une fiduciaire adaptée à votre projet.",
    download: "Imprimer mon rapport PDF",
    completeDetails: "Compléter mes informations",
    downloadHint: "Mise en page A4 · impression ou export PDF",
    booking: "Réserver un diagnostic gratuit",
    bookingHint: "Validation humaine · sans engagement",
  },
  empty: {
    eyebrow: "Résultat indisponible",
    title: "Votre diagnostic doit d’abord être complété.",
    description:
      "Pour protéger vos données, les réponses ne sont pas enregistrées. Un rafraîchissement ou un accès direct efface donc le résultat.",
    action: "Commencer mon diagnostic",
  },
  disclaimerLabel: "Estimation indicative",
} as const;
