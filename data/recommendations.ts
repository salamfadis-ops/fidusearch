import type { RecommendationDefinition } from "../types/knowledge";

export const RECOMMENDATIONS: readonly RecommendationDefinition[] = [
  {
    id: "artisan-pricing",
    title: "Construire un prix de revient complet",
    description:
      "Séparer temps de travail, matériaux, déplacements, charges fixes et marge.",
    professions: ["artisan"],
    priority: "important",
    order: 110,
    condition: { field: "activityDomain", operator: "equals", value: "artisan" },
    why: "Les activités artisanales combinent généralement temps, achats et équipements.",
    importance:
      "Le prix doit financer le travail non facturé, les charges et le renouvellement du matériel.",
    riskAvoided: "Marge négative malgré un carnet de commandes rempli.",
    sourceIds: ["seco-accounting"],
  },
  {
    id: "commerce-margin-monitoring",
    title: "Mettre en place le suivi des marges et du stock",
    description:
      "Suivre achats, ventes, retours, frais de paiement et rotation des marchandises.",
    professions: ["commerce"],
    priority: "important",
    order: 110,
    condition: { field: "activityDomain", operator: "equals", value: "commerce" },
    why: "Le commerce transforme des achats et du stock en marge.",
    importance:
      "Un chiffre d’affaires élevé peut masquer une marge ou une trésorerie insuffisante.",
    riskAvoided:
      "Surstock, prix insuffisant ou besoin de trésorerie découvert trop tard.",
    sourceIds: ["seco-accounting"],
  },
  {
    id: "services-contract-scope",
    title: "Formaliser le périmètre des prestations",
    description:
      "Définir livrables, exclusions, validation, responsabilité et conditions de paiement.",
    professions: ["services"],
    priority: "important",
    order: 110,
    condition: { field: "activityDomain", operator: "equals", value: "services" },
    why: "Une prestation immatérielle peut être interprétée différemment par le client et le prestataire.",
    importance: "Le périmètre contractuel protège la marge et facilite la facturation.",
    riskAvoided:
      "Travail non facturé, désaccord sur le résultat ou responsabilité mal délimitée.",
    sourceIds: ["seco-business-insurance"],
  },
  {
    id: "regulated-launch-gate",
    title: "Créer un jalon formel d’autorisation",
    description:
      "Conditionner le lancement commercial à une preuve d’autorisation ou de non-assujettissement.",
    professions: ["regulated"],
    priority: "urgent",
    order: 4,
    condition: { field: "isRegulated", operator: "equals", value: true },
    why: "Le domaine est déclaré comme potentiellement réglementé.",
    importance:
      "Le projet doit distinguer préparation commerciale et droit effectif d’exercer.",
    riskAvoided: "Lancement prématuré fondé sur une simple hypothèse.",
    sourceIds: ["seco-independent-guide"],
  },
  {
    id: "cyber-baseline",
    title: "Déployer une hygiène cyber minimale",
    description:
      "Inventorier les actifs, sécuriser les accès et tester des sauvegardes déconnectées.",
    professions: ["commerce", "services", "regulated"],
    priority: "important",
    order: 120,
    condition: { field: "hasDigitalExposure", operator: "equals", value: true },
    why: "L’activité dépend de données, d’outils numériques ou de canaux en ligne.",
    importance: "Les mesures de prévention précèdent toute décision de cyberassurance.",
    riskAvoided: "Arrêt d’activité, perte de données ou accès frauduleux.",
    sourceIds: ["seco-cybersecurity"],
  },
  {
    id: "employer-payroll-calendar",
    title: "Préparer le calendrier employeur",
    description:
      "Planifier contrats, paie, annonces sociales et assurances avant la première entrée.",
    professions: ["all"],
    priority: "important",
    order: 100,
    condition: { field: "hasEmployees", operator: "equals", value: true },
    why: "Des engagements sont prévus ou signalés.",
    importance:
      "Les affiliations et données salariales doivent être prêtes avant le premier décompte.",
    riskAvoided: "Salaire erroné, déclaration tardive ou couverture sociale incomplète.",
    sourceIds: ["avs-lpp", "suva-laa", "seco-independent-guide"],
  },
  {
    id: "salaried-transition-plan",
    title: "Établir un plan de transition salarié-indépendant",
    description:
      "Fixer temps disponible, seuil de revenus, date de décision et plan de sortie éventuel.",
    professions: ["all"],
    priority: "optimization",
    order: 130,
    condition: {
      field: "isSalariedTransition",
      operator: "equals",
      value: true,
    },
    why: "Le lancement sera mené en parallèle d’un emploi salarié.",
    importance:
      "Des critères explicites évitent une transition dictée uniquement par l’urgence.",
    riskAvoided: "Épuisement, progression trop lente ou départ sans sécurité financière.",
    sourceIds: ["seco-independent-guide"],
  },
] as const;
