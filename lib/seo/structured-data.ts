import { absoluteUrl, siteConfig } from "@/lib/site-config";

export type BreadcrumbItem = {
  label: string;
  path: `/${string}` | "/";
};

type FaqItem = {
  question: string;
  answer: string;
};

type PageStructuredDataOptions = {
  name: string;
  description: string;
  path: `/${string}` | "/";
  breadcrumbs: readonly BreadcrumbItem[];
};

const organizationId = absoluteUrl("/#organization");
const websiteId = absoluteUrl("/#website");

function createOrganization() {
  const logoUrl = absoluteUrl("/favicon.svg");

  return {
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    email: siteConfig.email,
    logo: {
      "@type": "ImageObject",
      "@id": absoluteUrl("/#logo"),
      url: logoUrl,
      contentUrl: logoUrl,
      caption: siteConfig.name,
    },
    areaServed: {
      "@type": "Country",
      name: "Suisse",
      identifier: siteConfig.country,
    },
    knowsLanguage: [siteConfig.language],
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.email,
      contactType: "service client",
      availableLanguage: ["français"],
      areaServed: siteConfig.country,
    },
  };
}

function createWebsite(description: string) {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    description,
    inLanguage: siteConfig.language,
    publisher: { "@id": organizationId },
  };
}

function createBreadcrumbList(pageUrl: string, breadcrumbs: readonly BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.path),
    })),
  };
}

export function createHomeStructuredData(
  description: string,
  faqItems: readonly FaqItem[],
) {
  const pageUrl = absoluteUrl("/");
  const pageId = `${pageUrl}#webpage`;
  const faqId = `${pageUrl}#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      createOrganization(),
      createWebsite(description),
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: siteConfig.name,
        description,
        inLanguage: siteConfig.language,
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        image: absoluteUrl("/og.png"),
        hasPart: { "@id": faqId },
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: absoluteUrl("/#faq"),
        inLanguage: siteConfig.language,
        isPartOf: { "@id": pageId },
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  } as const;
}

export function createPageStructuredData({
  name,
  description,
  path,
  breadcrumbs,
}: PageStructuredDataOptions) {
  const pageUrl = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@graph": [
      createBreadcrumbList(pageUrl, breadcrumbs),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name,
        description,
        inLanguage: siteConfig.language,
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        image: absoluteUrl("/og.png"),
      },
    ],
  } as const;
}
