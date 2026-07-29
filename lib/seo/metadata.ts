import type { Metadata } from "next";

import { seoContent } from "@/lib/content/seo";
import { siteConfig } from "@/lib/site-config";

export const socialImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: seoContent.socialImageAlt,
} as const;

export const indexableRobots = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
} as const satisfies NonNullable<Metadata["robots"]>;

type PageMetadataOptions = {
  title: string;
  description: string;
  path: `/${string}` | "/";
  socialTitle?: string;
  socialDescription?: string;
  keywords?: readonly string[];
};

export function createPageMetadata({
  title,
  description,
  path,
  socialTitle,
  socialDescription = description,
  keywords,
}: PageMetadataOptions): Metadata {
  const resolvedSocialTitle =
    socialTitle ??
    (title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`);

  return {
    title,
    description,
    ...(keywords ? { keywords: [...keywords] } : {}),
    alternates: {
      canonical: path,
    },
    robots: indexableRobots,
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: path,
      siteName: siteConfig.name,
      title: resolvedSocialTitle,
      description: socialDescription,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedSocialTitle,
      description: socialDescription,
      images: [socialImage.url],
    },
  };
}
