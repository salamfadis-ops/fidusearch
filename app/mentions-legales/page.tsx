import type { Metadata } from "next";

import {
  LegalDocument,
  LegalSection,
  TodoValue,
} from "@/components/legal/legal-document";
import { legalConfig } from "@/lib/legal/config";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Mentions légales",
  description:
    "Informations légales relatives au service Fidusearch exploité par VYDA SA.",
  path: "/mentions-legales",
});

export default function LegalNoticePage() {
  const fields = Object.values(legalConfig.operator);

  return (
    <LegalDocument
      eyebrow="Informations légales"
      title="Mentions légales"
      description="Fidusearch est la marque présentée au public. Le service est exploité par VYDA SA."
    >
      <LegalSection title="Identité de l’exploitant">
        <dl className="grid gap-4 sm:grid-cols-2">
          {fields.map((field) => (
            <div key={field.label} className="rounded-lg bg-surface-subtle p-4">
              <dt className="text-xs font-semibold tracking-[0.08em] text-foreground uppercase">
                {field.label}
              </dt>
              <dd className="mt-2">
                {"pending" in field && field.pending ? (
                  <TodoValue>{field.value}</TodoValue>
                ) : (
                  field.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </LegalSection>

      <LegalSection title="Marque et service">
        <p>
          « Fidusearch » désigne le service et la marque utilisés pour présenter la
          plateforme au public. L’entité exploitante est VYDA SA.
        </p>
      </LegalSection>

      <LegalSection title="Responsabilité éditoriale et hébergement">
        <p>
          Responsable de publication :{" "}
          <TodoValue>{legalConfig.operator.publicationManager.value}</TodoValue>.
        </p>
        <p>
          Hébergeur : <TodoValue>{legalConfig.operator.hostingProvider.value}</TodoValue>.
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
