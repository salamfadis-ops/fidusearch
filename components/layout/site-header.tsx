import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { landingContent } from "@/lib/content/landing";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  const content = landingContent.header;

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/75">
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-18">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 rounded-sm focus-visible:ring-3 focus-visible:ring-ring/20 focus-visible:outline-none"
          aria-label={content.homeLabel}
        >
          <span className="relative grid size-8 place-items-center overflow-hidden rounded-md bg-primary text-sm font-bold text-primary-foreground shadow-xs sm:size-9">
            {siteConfig.mark}
            <span
              aria-hidden="true"
              className="absolute -right-2 -bottom-2 size-4 rounded-full bg-brand-300/70 transition-transform duration-300 group-hover:scale-150"
            />
          </span>
          <span className="text-lg font-semibold tracking-[-0.03em] text-foreground">
            {siteConfig.name}
          </span>
        </Link>

        <nav
          aria-label={content.navigationLabel}
          className="hidden items-center gap-1 lg:flex"
        >
          {content.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/20 focus-visible:outline-none"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild size="sm">
            <a href={content.action.href} aria-label={content.action.ariaLabel}>
              {content.action.label}
            </a>
          </Button>
        </div>

        <details className="group relative md:hidden">
          <summary
            aria-label={content.mobileMenuLabel}
            className="grid size-11 cursor-pointer list-none place-items-center rounded-md border border-border bg-surface shadow-xs focus-visible:ring-3 focus-visible:ring-ring/20 focus-visible:outline-none [&::-webkit-details-marker]:hidden"
          >
            <span className="sr-only">{content.mobileMenuLabel}</span>
            <span className="grid gap-1.5" aria-hidden="true">
              <span className="h-px w-4 bg-foreground transition-transform group-open:translate-y-[0.21875rem] group-open:rotate-45" />
              <span className="h-px w-4 bg-foreground transition-transform group-open:-translate-y-[0.21875rem] group-open:-rotate-45" />
            </span>
          </summary>
          <div className="absolute top-12 right-0 w-[min(20rem,calc(100vw-2.5rem))] rounded-xl border border-border bg-surface p-3 shadow-xl">
            <nav aria-label={content.navigationLabel} className="grid">
              {content.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-3 text-sm font-medium text-foreground hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/20 focus-visible:outline-none"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <Button asChild size="lg" className="mt-2 w-full">
              <a href={content.action.href} aria-label={content.action.ariaLabel}>
                {content.action.label}
              </a>
            </Button>
          </div>
        </details>
      </Container>
    </header>
  );
}
