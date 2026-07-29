import type { Metadata } from "next";

import { DiagnosticResult } from "@/components/result/diagnostic-result";

export const metadata: Metadata = {
  title: "Votre résultat personnalisé",
  description:
    "Consultez votre score, votre recommandation et les prochaines étapes de votre projet avec Fidusearch.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DiagnosticResultPage() {
  return (
    <main id="main-content">
      <DiagnosticResult />
    </main>
  );
}
