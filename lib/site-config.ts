const fallbackUrl = "https://fidusearch.ch";

function normalizeSiteUrl(value: string) {
  try {
    return new URL(value).origin;
  } catch {
    return fallbackUrl;
  }
}

const siteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_APP_URL ?? fallbackUrl);

export const siteConfig = {
  name: "Fidusearch",
  mark: "F",
  description:
    "La plateforme suisse qui aide les entreprises à trouver la fiduciaire adaptée à leurs besoins.",
  url: siteUrl,
  locale: "fr_CH",
  language: "fr-CH",
  country: "CH",
  email: "contact@fidusearch.ch",
  skipToContentLabel: "Aller au contenu principal",
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, `${siteConfig.url}/`).toString();
}
