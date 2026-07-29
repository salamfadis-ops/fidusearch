export const bookingFormContent = {
  eyebrow: "Accompagnement personnalisé",
  title: "Faites valider votre feuille de route.",
  description:
    "Vos informations préremplies préparent naturellement la prochaine étape : recevoir la checklist, conserver le rapport et être accompagné par une fiduciaire adaptée. Aucun enregistrement n’est encore effectué dans cette version.",
  fields: {
    lastName: {
      label: "Nom",
      placeholder: "Votre nom",
    },
    firstName: {
      label: "Prénom",
      placeholder: "Votre prénom",
    },
    phone: {
      label: "Téléphone",
      placeholder: "+41 79 123 45 67",
      description: "Format suisse ou international accepté.",
    },
    email: {
      label: "E-mail",
      placeholder: "vous@entreprise.ch",
    },
    canton: {
      label: "Canton",
      placeholder: "Sélectionner un canton",
    },
    consent: {
      label:
        "J’accepte que mes informations et les réponses à mon diagnostic soient utilisées pour générer mon rapport et, si nécessaire, transmises à une fiduciaire adaptée à ma demande.",
      description:
        "Ce consentement est nécessaire au traitement de votre demande. Aucune transmission ni aucun enregistrement n’est encore effectué dans cette version.",
    },
    marketing: {
      label: "Je souhaite recevoir les actualités et offres de Fidusearch.",
      description:
        "Facultatif. Vous pourrez retirer ce consentement à tout moment, indépendamment de votre demande.",
    },
    privacyLink: "Consulter la politique de confidentialité",
    legalLink: "Mentions légales",
  },
  submit: "Débloquer mon accompagnement",
  submitting: "Validation…",
  success: {
    title: "Votre demande est prête.",
    description:
      "Le formulaire est valide. Aucun envoi ni enregistrement n’a été effectué pour le moment.",
  },
  error: "La demande n’a pas pu être préparée. Vérifiez les informations puis réessayez.",
  reassurance: [
    "Rapport et checklist prêts à partager",
    "Feuille de route validée avec un expert",
    "Fiduciaire sélectionnée selon votre projet",
  ],
} as const;
