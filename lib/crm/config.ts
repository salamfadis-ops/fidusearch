import type { CrmDateFilter, CrmLeadSource, CrmLeadStatus } from "../../types/crm";

export const CRM_STATUS_LABELS: Record<CrmLeadStatus, string> = {
  pending: "Nouveau",
  contacted: "Contacté",
  qualified: "Qualifié",
  converted: "Converti",
  archived: "Archivé",
};

export const CRM_SOURCE_LABELS: Record<CrmLeadSource, string> = {
  diagnostic: "Diagnostic",
  landing: "Landing page",
  "business-start": "Business Start 360",
  referral: "Recommandation",
  other: "Autre",
};

export const CRM_DATE_LABELS: Record<CrmDateFilter, string> = {
  all: "Toutes les dates",
  today: "Aujourd’hui",
  "7-days": "7 derniers jours",
  "30-days": "30 derniers jours",
};

export const crmContent = {
  navigation: {
    product: "Fidusearch CRM",
    environment: "Préversion locale",
  },
  security: {
    title: "Accès non protégé",
    description:
      "Cette préversion ne contient que des données de démonstration. Ajoutez l’authentification avant toute mise en production.",
  },
  header: {
    eyebrow: "Pilotage commercial",
    title: "Dashboard",
    description:
      "Suivez les demandes entrantes, priorisez les contacts et centralisez les prochaines actions.",
  },
  metrics: {
    total: "Leads au total",
    pending: "Nouveaux",
    active: "En cours",
    converted: "Convertis",
  },
  filters: {
    searchLabel: "Rechercher un lead",
    searchPlaceholder: "Nom, e-mail, téléphone, canton ou note…",
    statusLabel: "Filtrer par statut",
    sourceLabel: "Filtrer par origine",
    dateLabel: "Filtrer par date",
    allStatuses: "Tous les statuts",
    allSources: "Toutes les origines",
    reset: "Réinitialiser",
  },
  list: {
    title: "Liste des leads",
    resultCount: (count: number) => `${count} lead${count > 1 ? "s" : ""}`,
    columns: {
      lead: "Lead",
      status: "Statut",
      source: "Origine",
      date: "Date",
      notes: "Notes",
      action: "Action",
    },
    open: "Ouvrir",
    emptyTitle: "Aucun lead ne correspond.",
    emptyDescription: "Modifiez la recherche ou réinitialisez les filtres.",
    noNotes: "Aucune note",
  },
  detail: {
    eyebrow: "Fiche lead",
    emptyTitle: "Sélectionnez un lead",
    emptyDescription: "Les coordonnées, le statut et les notes apparaîtront ici.",
    contact: "Coordonnées",
    phone: "Téléphone",
    email: "E-mail",
    canton: "Canton",
    score: "Score",
    status: "Statut",
    source: "Origine",
    createdAt: "Créé le",
    notes: "Notes internes",
    notesPlaceholder:
      "Ajouter le contexte, le prochain contact ou une information utile…",
    saveNote: "Enregistrer la note",
    localOnly: "Modification locale uniquement",
    saved: "Modifications appliquées dans cette session.",
  },
} as const;
