import Link from "next/link";

import { Container } from "@/components/layout/container";
import { landingContent } from "@/lib/content/landing";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const content = landingContent.footer;

  return (
    <footer className="border-t border-border bg-neutral-950 py-12 text-neutral-300 sm:py-16">
      <Container>
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.25fr_0.75fr_0.75fr] md:gap-16">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-sm text-white focus-visible:ring-3 focus-visible:ring-brand-300/30 focus-visible:outline-none"
              aria-label={landingContent.header.homeLabel}
            >
              <span className="grid size-9 place-items-center rounded-md bg-brand-300 font-bold text-neutral-950">
                {siteConfig.mark}
              </span>
              <span className="text-lg font-semibold tracking-[-0.03em]">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-5 text-sm leading-6 text-neutral-400">
              {content.description}
            </p>
          </div>

          <nav aria-label={content.navigationLabel}>
            <p className="text-xs font-semibold tracking-[0.14em] text-neutral-500 uppercase">
              {content.navigationLabel}
            </p>
            <ul className="mt-4 grid gap-3">
              {content.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-neutral-300 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-brand-300/30 focus-visible:outline-none"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-neutral-500 uppercase">
              {content.contactLabel}
            </p>
            <a
              href={content.contactHref}
              className="mt-4 inline-block text-sm text-neutral-300 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-brand-300/30 focus-visible:outline-none"
            >
              {content.contactLabel}
            </a>
            <ul className="mt-5 grid gap-2">
              {content.legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-neutral-400 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-brand-300/30 focus-visible:outline-none"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 grid gap-2 text-xs text-neutral-500 sm:grid-cols-[1fr_auto] sm:items-end">
          <div className="space-y-1.5">
            <p>
              © {new Date().getFullYear()} {content.copyright}
            </p>
            <p>{content.operatorNotice}</p>
          </div>
          <p>{content.location}</p>
        </div>
      </Container>
    </footer>
  );
}
