import { SectionContainer } from "@/components/layout/section-container";
import { Reveal, Stagger, StaggerItem } from "@/components/landing/landing-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { BusinessStartContent } from "@/types/landing";

type BusinessStart360Props = {
  content: BusinessStartContent;
};

export function BusinessStart360({ content }: BusinessStart360Props) {
  return (
    <SectionContainer
      id={content.id}
      aria-labelledby={`${content.id}-title`}
      tone="inverse"
      className="scroll-mt-20 overflow-hidden"
    >
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute -top-40 -right-40 size-96 rounded-full bg-brand-500/20 blur-3xl"
        />

        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <Badge
                variant="primary"
                size="lg"
                className="border-brand-300/20 bg-brand-300/10 text-brand-200"
              >
                {content.badge}
              </Badge>
              <span className="text-xs font-semibold tracking-[0.14em] text-brand-300 uppercase">
                {content.eyebrow}
              </span>
            </div>

            <h2
              id={`${content.id}-title`}
              className="mt-6 text-4xl font-semibold tracking-[-0.045em] text-balance text-white sm:text-5xl lg:text-6xl"
            >
              {content.title}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-pretty text-neutral-300">
              {content.description}
            </p>

            <Stagger className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2" stagger={0.07}>
              {content.features.map((feature) => (
                <StaggerItem key={feature.title}>
                  <article className="border-l border-brand-400/50 pl-4">
                    <h3 className="font-semibold text-white">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-neutral-400">
                      {feature.description}
                    </p>
                  </article>
                </StaggerItem>
              ))}
            </Stagger>

            <Button
              asChild
              size="lg"
              className="mt-10 bg-white text-neutral-950 hover:bg-neutral-100"
            >
              <a href={content.action.href}>
                {content.action.label}
                <span aria-hidden="true">→</span>
              </a>
            </Button>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-xl backdrop-blur sm:p-7">
              <div className="rounded-2xl border border-white/10 bg-neutral-950/70 p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.14em] text-brand-300 uppercase">
                  {content.journeyLabel}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-white">
                  {content.journeyTitle}
                </h3>

                <ol className="mt-8 space-y-3">
                  {content.journeySteps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-center gap-4 rounded-xl border border-white/8 bg-white/[0.04] p-4"
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-300/15 font-mono text-xs text-brand-200">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm font-medium text-neutral-200">{step}</span>
                    </li>
                  ))}
                </ol>

                <p className="mt-6 border-t border-white/10 pt-5 text-sm text-neutral-400">
                  {content.journeyFooter}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </SectionContainer>
  );
}
