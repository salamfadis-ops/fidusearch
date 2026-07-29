import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import type { HeroContent } from "@/types/landing";

type HeroProps = {
  content: HeroContent;
};

export function Hero({ content }: HeroProps) {
  const exampleId = content.secondaryAction.href.startsWith("#")
    ? content.secondaryAction.href.slice(1)
    : undefined;

  return (
    <section
      id={content.id}
      aria-labelledby={`${content.id}-title`}
      className="relative isolate scroll-mt-24 overflow-hidden border-b border-border/70 bg-background pt-12 pb-section-sm sm:pt-20 lg:min-h-[calc(100svh-4.5rem)] lg:pt-24 lg:pb-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-30 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in srgb, var(--ds-border) 52%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--ds-border) 52%, transparent) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage: "linear-gradient(to bottom, black 0%, transparent 82%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -top-72 left-[62%] -z-20 size-[46rem] -translate-x-1/2 rounded-full bg-brand-200/55 blur-3xl sm:size-[58rem]"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 -left-72 -z-20 size-[38rem] -translate-y-1/2 rounded-full bg-white/80 blur-3xl"
      />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14 xl:gap-20">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-surface/90 px-3 py-1.5 text-[0.6875rem] font-semibold tracking-[0.12em] text-primary uppercase shadow-xs backdrop-blur sm:text-xs">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-400 opacity-40" />
                <span className="relative inline-flex size-2 rounded-full bg-brand-500" />
              </span>
              {content.eyebrow}
            </p>

            <h1
              id={`${content.id}-title`}
              className="mt-6 max-w-[12ch] text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.06em] text-balance text-foreground"
            >
              {content.titleBefore}{" "}
              <span className="text-primary">{content.titleEmphasis}</span>
              {content.titleAfter ? ` ${content.titleAfter}` : null}
            </h1>

            <p className="mt-7 max-w-[42rem] text-lg leading-8 text-pretty text-muted-foreground sm:text-xl">
              {content.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="group w-full shadow-md sm:w-auto">
                <a
                  href={content.primaryAction.href}
                  aria-label={content.primaryAction.ariaLabel}
                >
                  {content.primaryAction.label}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-border-strong bg-surface/70 backdrop-blur hover:bg-surface sm:w-auto"
              >
                <a href={content.secondaryAction.href}>{content.secondaryAction.label}</a>
              </Button>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:gap-5">
              <p className="text-xs font-medium tracking-[0.06em] text-muted-foreground uppercase">
                {content.trustLabel}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {content.trustItems.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground sm:text-sm"
                  >
                    <span
                      className="grid size-4 place-items-center rounded-full bg-brand-soft text-[0.625rem] font-bold text-brand-soft-foreground"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[36rem] lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-8 -z-20 rounded-[3rem] bg-gradient-to-br from-brand-200/70 via-white/35 to-transparent blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute top-7 -right-3 -bottom-5 left-7 -z-10 rotate-2 rounded-[2rem] border border-brand-200/70 bg-brand-100/70 shadow-lg sm:-right-5 sm:left-10"
            />

            <article
              id={exampleId}
              aria-label={content.preview.title}
              className="scroll-mt-28 overflow-hidden rounded-[1.75rem] border border-border/90 bg-surface/95 shadow-xl backdrop-blur-xl sm:rounded-[2rem]"
            >
              <header className="flex items-center justify-between border-b border-border bg-surface-subtle/70 px-5 py-3.5 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-7 place-items-center rounded-sm bg-primary text-[0.6875rem] font-bold text-primary-foreground">
                    F
                  </span>
                  <span className="text-xs font-semibold text-foreground sm:text-sm">
                    {content.preview.overline}
                  </span>
                </div>
                <span className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[0.5625rem] tracking-[0.1em] text-muted-foreground uppercase shadow-xs sm:text-[0.625rem]">
                  {content.preview.disclaimer}
                </span>
              </header>

              <div className="p-5 sm:p-7">
                <div className="flex items-start justify-between gap-4 sm:gap-7">
                  <div className="min-w-0 pt-1">
                    <p className="max-w-[17rem] text-xl leading-tight font-semibold tracking-[-0.03em] text-balance text-foreground sm:text-2xl">
                      {content.preview.title}
                    </p>
                  </div>

                  <div className="relative grid size-20 shrink-0 place-items-center rounded-full bg-muted shadow-inner sm:size-24">
                    <div
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: `conic-gradient(var(--ds-primary) ${content.preview.matchValue}, var(--ds-muted) 0)`,
                      }}
                    />
                    <div className="relative grid size-[4.25rem] place-items-center rounded-full bg-surface text-center shadow-xs sm:size-20">
                      <div>
                        <p className="text-lg leading-none font-semibold text-foreground sm:text-xl">
                          {content.preview.matchValue}
                        </p>
                        <p className="mt-1 text-[0.5rem] font-semibold tracking-[0.12em] text-muted-foreground uppercase sm:text-[0.5625rem]">
                          {content.preview.matchLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
                  {content.preview.criteria.map((criterion, index) => (
                    <div
                      key={criterion.label}
                      className="group rounded-xl border border-border bg-surface-subtle/60 p-4 transition-colors hover:border-brand-300 hover:bg-brand-50/70"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[0.6875rem] font-medium tracking-wide text-muted-foreground uppercase">
                          {criterion.label}
                        </span>
                        <span className="font-mono text-[0.625rem] text-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="mt-3 text-sm font-semibold text-foreground sm:text-base">
                        {criterion.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-primary/15 bg-brand-soft/55 p-4">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-brand-soft-foreground sm:text-sm">
                    <span
                      className="size-2 rounded-full bg-brand-500"
                      aria-hidden="true"
                    />
                    {content.preview.status}
                  </span>
                  <span className="text-primary" aria-hidden="true">
                    →
                  </span>
                </div>
              </div>
            </article>

            <div className="absolute -bottom-5 -left-3 rounded-xl border border-border bg-surface/95 px-4 py-3 shadow-lg backdrop-blur sm:-bottom-7 sm:-left-7">
              <div className="flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  ✓
                </span>
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    {content.trustItems[0]}
                  </p>
                  <p className="mt-0.5 text-[0.625rem] text-muted-foreground">
                    {content.preview.disclaimer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
