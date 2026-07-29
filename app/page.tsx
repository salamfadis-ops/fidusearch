import type { Metadata } from "next";

import { Benefits } from "@/components/landing/benefits";
import { BusinessStart360 } from "@/components/landing/business-start-360";
import { CreatorKit } from "@/components/landing/creator-kit";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { LandingMotionProvider } from "@/components/landing/landing-motion";
import { JsonLd } from "@/components/seo/json-ld";
import { landingContent } from "@/lib/content/landing";
import { createPageMetadata } from "@/lib/seo/metadata";
import { createHomeStructuredData } from "@/lib/seo/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: landingContent.seo.title,
  description: landingContent.seo.description,
  keywords: [...landingContent.seo.keywords],
  path: "/",
});

const structuredData = createHomeStructuredData(
  landingContent.seo.description,
  landingContent.faq.items,
);

export default function HomePage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <LandingMotionProvider>
        <main id="main-content">
          <Hero content={landingContent.hero} />
          <Benefits content={landingContent.benefits} />
          <HowItWorks content={landingContent.howItWorks} />
          <BusinessStart360 content={landingContent.businessStart} />
          <CreatorKit content={landingContent.creatorKit} />
          <Faq content={landingContent.faq} />
          <FinalCta content={landingContent.finalCta} />
        </main>
      </LandingMotionProvider>
    </>
  );
}
