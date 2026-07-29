import type { LandingPageContent } from "@/types/landing";

const contactHref =
  "mailto:contact@fidusearch.ch?subject=Je%20souhaite%20trouver%20ma%20fiduciaire";
const creatorKitHref =
  "mailto:contact@fidusearch.ch?subject=Je%20souhaite%20recevoir%20le%20Kit%20Cr%C3%A9ateur";

export const landingContent = {
  seo: {
    title: "Trouver une fiduciaire en Suisse | Fidusearch",
    description:
      "Fidusearch vous aide à trouver la fiduciaire adaptée à votre entreprise, votre secteur et votre région en Suisse.",
    keywords: [
      "fiduciaire Suisse",
      "trouver une fiduciaire",
      "création entreprise Suisse",
      "comptabilité PME",
      "fiduciaire indépendant",
      "création Sàrl",
    ],
    ogImageAlt: "Fidusearch relie une entreprise suisse à une fiduciaire de confiance.",
  },
  header: {
    homeLabel: "Fidusearch, retour à l’accueil",
    navigationLabel: "Navigation principale",
    mobileMenuLabel: "Ouvrir la navigation",
    navigation: [
      { label: "Avantages", href: "/#avantages" },
      { label: "Comment ça marche", href: "/#comment-ca-marche" },
      { label: "Solutions", href: "/#business-start-360" },
      { label: "FAQ", href: "/#faq" },
    ],
    action: {
      label: "Trouver ma fiduciaire",
      href: "/diagnostic",
      ariaLabel: "Commencer ma recherche de fiduciaire",
    },
  },
  footer: {
    description:
      "La plateforme suisse qui simplifie la rencontre entre entreprises et fiduciaires.",
    navigationLabel: "Navigation principale",
    navigation: [
      { label: "Avantages", href: "/#avantages" },
      { label: "Fonctionnement", href: "/#comment-ca-marche" },
      { label: "Business Start 360", href: "/#business-start-360" },
      { label: "Kit Créateur", href: "/#kit-createur" },
      { label: "FAQ", href: "/#faq" },
    ],
    contactLabel: "contact@fidusearch.ch",
    contactHref: "mailto:contact@fidusearch.ch",
    legalLinks: [
      { label: "Mentions légales", href: "/mentions-legales" },
      {
        label: "Politique de confidentialité",
        href: "/politique-de-confidentialite",
      },
    ],
    operatorNotice: "Fidusearch est un service exploité par VYDA SA.",
    copyright: "Fidusearch. Tous droits réservés.",
    location: "Conçu en Suisse.",
  },
  hero: {
    id: "hero",
    eyebrow: "Diagnostic gratuit · Feuille de route personnalisée",
    titleBefore: "Créez votre entreprise en Suisse avec",
    titleEmphasis: "les bons experts.",
    titleAfter: "",
    description:
      "Recevez gratuitement votre feuille de route personnalisée, votre estimation de budget et trouvez la fiduciaire adaptée.",
    primaryAction: {
      label: "Commencer mon diagnostic gratuit",
      href: "/diagnostic",
      ariaLabel: "Commencer mon diagnostic gratuit de création d’entreprise",
    },
    secondaryAction: {
      label: "Voir un exemple",
      href: "#hero-example",
    },
    trustLabel: "Votre diagnostic inclut",
    trustItems: ["Feuille de route", "Budget estimatif", "Experts adaptés"],
    preview: {
      overline: "Fidusearch Diagnostic",
      title: "Votre projet en un coup d’œil",
      matchLabel: "Score",
      matchValue: "92%",
      criteria: [
        { label: "Forme juridique", value: "Sàrl" },
        { label: "Budget", value: "CHF 4’500 – 7’500" },
        { label: "Délais", value: "4 à 6 semaines" },
        { label: "Étapes restantes", value: "3 sur 7" },
      ],
      status: "3 étapes avant votre feuille de route",
      disclaimer: "Exemple personnalisé",
    },
  },
  benefits: {
    id: "avantages",
    eyebrow: "Pourquoi Fidusearch",
    title: "Choisir sa fiduciaire ne devrait pas être une loterie.",
    description:
      "Une bonne collaboration commence par un besoin bien compris. Fidusearch structure votre recherche pour vous permettre de comparer ce qui compte vraiment.",
    items: [
      {
        index: "01",
        title: "Un besoin clairement posé",
        description:
          "Votre situation, vos priorités et vos contraintes sont réunies dans une demande lisible.",
        proof: "Moins d’allers-retours inutiles",
      },
      {
        index: "02",
        title: "Des profils qui font sens",
        description:
          "Expertise, langues, localisation et type de clientèle permettent d’orienter la recherche.",
        proof: "Des critères utiles, pas un annuaire",
      },
      {
        index: "03",
        title: "Une décision plus sereine",
        description:
          "Vous avancez avec une vision plus claire des correspondances entre votre besoin et chaque profil.",
        proof: "Le bon fit avant le premier échange",
      },
      {
        index: "04",
        title: "Pensé pour la Suisse",
        description:
          "Le parcours tient compte des réalités des indépendants, créateurs et PME suisses.",
        proof: "Un contexte local dès le départ",
      },
    ],
  },
  howItWorks: {
    id: "comment-ca-marche",
    eyebrow: "Comment ça marche",
    title: "De votre besoin au bon échange, simplement.",
    description:
      "Un parcours court, sans jargon, conçu pour transformer une recherche diffuse en décision structurée.",
    steps: [
      {
        index: "01",
        title: "Décrivez votre situation",
        description:
          "Quelques informations suffisent pour cadrer votre entreprise, vos attentes et votre calendrier.",
      },
      {
        index: "02",
        title: "Identifiez les profils adaptés",
        description:
          "Votre recherche est rapprochée de fiduciaires pertinentes selon des critères concrets.",
      },
      {
        index: "03",
        title: "Échangez et choisissez",
        description:
          "Comparez les approches, posez vos questions et retenez la relation qui vous inspire confiance.",
      },
    ],
    action: {
      label: "Commencer ma recherche",
      href: "/diagnostic",
    },
  },
  businessStart: {
    id: "business-start-360",
    badge: "Business Start 360",
    eyebrow: "Création d’entreprise",
    title: "Votre lancement, cadré à 360°.",
    description:
      "La création d’une entreprise ne se résume pas à choisir une forme juridique. Business Start 360 vous aide à aborder les décisions administratives, financières et fiduciaires dans le bon ordre.",
    features: [
      {
        title: "Structure et création",
        description:
          "Clarifiez les premières décisions et les démarches qui en découlent.",
      },
      {
        title: "Comptabilité et fiscalité",
        description:
          "Anticipez la mise en place comptable et les obligations essentielles.",
      },
      {
        title: "Prévoyance et assurances",
        description: "Identifiez les protections à considérer selon votre situation.",
      },
      {
        title: "Partenaires adaptés",
        description: "Entourez-vous de professionnels cohérents avec votre projet.",
      },
    ],
    action: {
      label: "Préparer mon lancement",
      href: contactHref,
    },
    journeyLabel: "Votre parcours",
    journeyTitle: "Les fondations d’un lancement solide",
    journeySteps: [
      "Cadrage du projet",
      "Choix structurants",
      "Mise en place",
      "Suivi du démarrage",
    ],
    journeyFooter: "Une vision claire avant de vous engager.",
  },
  creatorKit: {
    id: "kit-createur",
    eyebrow: "Kit Créateur",
    title: "Les décisions essentielles, avant qu’elles ne deviennent urgentes.",
    description:
      "Un guide pratique pour structurer vos premières réflexions et préparer des échanges plus efficaces avec vos futurs partenaires.",
    contentsLabel: "Dans le kit",
    contents: [
      "Checklist des étapes de création",
      "Questions à poser à une fiduciaire",
      "Repères pour préparer son budget",
      "Points de vigilance avant le lancement",
    ],
    format: "Guide pratique · Suisse · Gratuit",
    action: {
      label: "Recevoir le Kit Créateur",
      href: creatorKitHref,
    },
    previewTitle: "Kit Créateur",
    previewEdition: "Édition Suisse",
    previewChapters: ["Démarrer", "Structurer", "Anticiper", "S’entourer"],
  },
  faq: {
    id: "faq",
    eyebrow: "Questions fréquentes",
    title: "Tout ce qu’il faut savoir avant de commencer.",
    description:
      "Les réponses essentielles sur Fidusearch, Business Start 360 et le Kit Créateur.",
    expandLabel: "Afficher la réponse",
    items: [
      {
        question: "À qui s’adresse Fidusearch ?",
        answer:
          "Fidusearch est pensé pour les indépendants, les créateurs d’entreprise et les PME qui recherchent une fiduciaire adaptée à leur situation en Suisse.",
      },
      {
        question: "Comment Fidusearch facilite-t-il la recherche ?",
        answer:
          "La plateforme structure votre besoin autour de critères concrets comme l’expertise recherchée, la région, les langues et le type d’entreprise afin de rendre les profils plus simples à comparer.",
      },
      {
        question: "Fidusearch remplace-t-il une fiduciaire ?",
        answer:
          "Non. Fidusearch facilite la mise en relation. Les prestations, recommandations et responsabilités fiduciaires restent définies directement avec le professionnel choisi.",
      },
      {
        question: "Qu’est-ce que Business Start 360 ?",
        answer:
          "Business Start 360 est un parcours destiné aux créateurs qui souhaitent aborder leur lancement de manière coordonnée, au-delà des seules formalités de constitution.",
      },
      {
        question: "Que contient le Kit Créateur ?",
        answer:
          "Il rassemble une checklist de création, les questions utiles à poser à une fiduciaire, des repères budgétaires et les principaux points de vigilance avant le lancement.",
      },
      {
        question: "Le service couvre-t-il toute la Suisse ?",
        answer:
          "Fidusearch est conçu pour le marché suisse. La disponibilité des profils peut varier selon la région, les langues et la spécialisation recherchée.",
      },
    ],
  },
  finalCta: {
    id: "cta-final",
    eyebrow: "Le bon partenaire change tout",
    title: "Votre prochaine décision financière mérite le bon interlocuteur.",
    description:
      "Expliquez-nous où vous en êtes. Nous vous aiderons à transformer votre recherche en prochaine étape claire.",
    primaryAction: {
      label: "Trouver ma fiduciaire",
      href: "/diagnostic",
      ariaLabel: "Contacter Fidusearch pour trouver ma fiduciaire",
    },
    secondaryAction: {
      label: "Comprendre le parcours",
      href: "/#comment-ca-marche",
    },
    reassurance: "Premier échange sans engagement.",
  },
} as const satisfies LandingPageContent;
