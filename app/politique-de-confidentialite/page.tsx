import type { Metadata } from "next";
import Link from "next/link";

import {
  LegalDocument,
  LegalSection,
  TodoValue,
} from "@/components/legal/legal-document";
import { legalConfig } from "@/lib/legal/config";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité du service Fidusearch, structurée selon la LPD suisse.",
  path: "/politique-de-confidentialite",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      eyebrow="Protection des données"
      title="Politique de confidentialité"
      description="Cette politique explique de manière transparente comment les données liées au diagnostic Fidusearch sont traitées. Les paramètres de production non confirmés sont signalés explicitement."
    >
      <LegalSection title="1. Responsable du traitement">
        <p>Le responsable du traitement est VYDA SA, exploitant du service Fidusearch.</p>
        <p>
          Adresse : <TodoValue>{legalConfig.operator.address.value}</TodoValue>.
        </p>
        <p>
          Contact : <TodoValue>{legalConfig.operator.contactEmail.value}</TodoValue>.
        </p>
      </LegalSection>

      <LegalSection title="2. Données collectées">
        <p>
          Le formulaire final prévoit la collecte du prénom, du nom, de l’adresse e-mail,
          du numéro de téléphone, du canton et des choix de consentement.
        </p>
        <p>
          Des données techniques strictement nécessaires peuvent être traitées lors de
          l’accès au service. Leur liste dépendra de l’hébergement de production et doit
          être confirmée dans la section consacrée aux prestataires.
        </p>
      </LegalSection>

      <LegalSection title="3. Réponses au diagnostic">
        <p>
          Les réponses décrivent notamment le projet, l’activité, la situation, le canton
          et le calendrier envisagé. Elles sont utilisées pour calculer le score et
          composer la feuille de route personnalisée.
        </p>
        <p>
          Dans la version actuelle, ces réponses restent dans la session du navigateur :
          aucun enregistrement en base ni envoi à une API n’est effectué.
        </p>
      </LegalSection>

      <LegalSection title="4. Finalités du traitement">
        <ul className="list-disc space-y-2 pl-5">
          <li>générer et présenter le rapport personnalisé ;</li>
          <li>préparer la demande de prise de contact ;</li>
          <li>identifier une fiduciaire adaptée au profil déclaré ;</li>
          <li>répondre aux demandes et assurer le suivi de la relation ;</li>
          <li>
            envoyer des communications commerciales uniquement lorsque la case facultative
            correspondante a été cochée.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Transmission à une fiduciaire partenaire">
        <p>
          Si cette fonctionnalité est activée et qu’une mise en relation est nécessaire,
          les coordonnées et les éléments utiles du diagnostic pourront être transmis à
          une fiduciaire sélectionnée selon la demande. La transmission sera limitée aux
          informations nécessaires à l’évaluation et au traitement de la demande.
        </p>
        <p>
          La liste ou les catégories définitives de partenaires et le processus de
          sélection devront être confirmés avant la mise en production.
        </p>
      </LegalSection>

      <LegalSection title="6. Prestataires techniques">
        <p>
          <TodoValue>{legalConfig.privacy.technicalProviders}</TodoValue>.
        </p>
      </LegalSection>

      <LegalSection title="7. Hébergement">
        <p>
          <TodoValue>{legalConfig.privacy.hosting}</TodoValue>.
        </p>
      </LegalSection>

      <LegalSection title="8. Cookies et mesure d’audience">
        <p>
          <TodoValue>{legalConfig.privacy.analytics}</TodoValue>.
        </p>
      </LegalSection>

      <LegalSection title="9. Durée de conservation">
        <p>
          <TodoValue>{legalConfig.privacy.retention}</TodoValue>.
        </p>
      </LegalSection>

      <LegalSection title="10. Sécurité">
        <p>
          Dans cette version, les réponses ne quittent pas la session du navigateur. Les
          mesures de production devront être adaptées aux risques et documentées avant
          tout enregistrement ou toute transmission.
        </p>
        <p>
          <TodoValue>{legalConfig.privacy.security}</TodoValue>.
        </p>
      </LegalSection>

      <LegalSection title="11. Droits des personnes">
        <p>
          Dans les limites prévues par la LPD, toute personne peut notamment demander si
          des données la concernant sont traitées, obtenir l’accès à ces données et
          demander leur rectification ou leur effacement.
        </p>
        <p>
          Les demandes devront être adressées à :{" "}
          <TodoValue>{legalConfig.operator.contactEmail.value}</TodoValue>.
        </p>
      </LegalSection>

      <LegalSection title="12. Contact">
        <p>
          Pour toute question relative à cette politique ou à l’exercice de vos droits,
          utilisez l’adresse suivante :{" "}
          <TodoValue>{legalConfig.operator.contactEmail.value}</TodoValue>.
        </p>
        <p>
          Les informations d’identification complètes figurent dans les{" "}
          <Link
            href="/mentions-legales"
            className="font-medium text-primary underline underline-offset-2"
          >
            mentions légales
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="13. Transferts éventuels à l’étranger">
        <p>
          <TodoValue>{legalConfig.privacy.foreignTransfers}</TodoValue>.
        </p>
      </LegalSection>

      <LegalSection title="14. Date de mise à jour">
        <p>Dernière mise à jour : {legalConfig.privacy.updatedAt}.</p>
      </LegalSection>
    </LegalDocument>
  );
}
