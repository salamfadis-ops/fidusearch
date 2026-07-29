import { SectionContainer } from "@/components/layout/section-container";
import { Reveal, Stagger, StaggerItem } from "@/components/landing/landing-motion";
import { Button } from "@/components/ui/button";
import type { CreatorKitContent } from "@/types/landing";

type CreatorKitProps = {
  content: CreatorKitContent;
};

export function CreatorKit({ content }: CreatorKitProps) {
  return (
    <SectionContainer
      id={content.id}
      aria-labelledby={`${content.id}-title`}
      tone="surface"
      className="scroll-mt-20 overflow-hidden"
    >
      <div className="grid items-center gap-14 lg:grid-cols-[0.86fr_1.14fr] lg:gap-24">
        <Reveal direction="right" className="order-2 lg:order-1">
          <div className="relative mx-auto max-w-md">
            <div
              aria-hidden="true"
              className="absolute inset-6 translate-x-6 translate-y-6 rotate-3 rounded-3xl border border-border bg-brand-soft"
            />
            <div className="relative min-h-[30rem] overflow-hidden rounded-3xl border border-border bg-surface p-7 shadow-xl sm:p-9">
              <div className="flex items-start justify-between gap-5 border-b border-border pb-7">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                    {content.previewEdition}
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-foreground">
                    {content.previewTitle}
                  </h3>
                </div>
                <span className="grid size-12 place-items-center rounded-xl bg-primary font-mono text-sm font-bold text-primary-foreground">
                  F
                </span>
              </div>

              <div className="mt-8 space-y-5">
                {content.previewChapters.map((chapter, index) => (
                  <div
                    key={chapter}
                    className="grid grid-cols-[2rem_1fr] items-center gap-3"
                  >
                    <span className="font-mono text-xs text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-foreground">{chapter}</p>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-brand-300"
                          style={{ width: `${82 - index * 11}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="absolute right-7 bottom-7 left-7 rounded-xl bg-surface-subtle px-4 py-3 text-center font-mono text-[0.625rem] tracking-[0.1em] text-muted-foreground uppercase sm:right-9 sm:left-9">
                {content.format}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            {content.eyebrow}
          </p>
          <h2
            id={`${content.id}-title`}
            className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-balance text-foreground sm:text-5xl"
          >
            {content.title}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-pretty text-muted-foreground">
            {content.description}
          </p>

          <p className="mt-9 text-xs font-semibold tracking-[0.12em] text-foreground uppercase">
            {content.contentsLabel}
          </p>
          <Stagger className="mt-4 grid gap-3 sm:grid-cols-2" stagger={0.06}>
            {content.contents.map((item) => (
              <StaggerItem
                key={item}
                className="flex items-start gap-3 rounded-xl bg-surface-subtle p-4"
              >
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold text-brand-soft-foreground">
                  ✓
                </span>
                <span className="text-sm leading-6 text-foreground">{item}</span>
              </StaggerItem>
            ))}
          </Stagger>

          <Button asChild size="lg" className="mt-9 w-full sm:w-auto">
            <a href={content.action.href}>
              {content.action.label}
              <span aria-hidden="true">→</span>
            </a>
          </Button>
        </Reveal>
      </div>
    </SectionContainer>
  );
}
