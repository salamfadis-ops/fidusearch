import type { Metadata } from "next";

import { DiagnosticStart } from "@/components/diagnostic/diagnostic-start";
import { Container } from "@/components/layout/container";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { seoContent } from "@/lib/content/seo";
import { createPageMetadata } from "@/lib/seo/metadata";
import { createPageStructuredData, type BreadcrumbItem } from "@/lib/seo/structured-data";

export const metadata: Metadata = createPageMetadata({
  ...seoContent.diagnostic,
  path: "/diagnostic",
});

const breadcrumbs = [
  { label: seoContent.breadcrumbs.home, path: "/" },
  { label: seoContent.breadcrumbs.diagnostic, path: "/diagnostic" },
] as const satisfies readonly BreadcrumbItem[];

const structuredData = createPageStructuredData({
  name: seoContent.diagnostic.title,
  description: seoContent.diagnostic.description,
  path: "/diagnostic",
  breadcrumbs,
});

export default function DiagnosticPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <main id="main-content">
        <div className="border-b border-border bg-surface-subtle/55 py-3">
          <Container>
            <Breadcrumbs
              items={breadcrumbs}
              ariaLabel={seoContent.breadcrumbs.ariaLabel}
            />
          </Container>
        </div>
        <DiagnosticStart />
      </main>
    </>
  );
}
