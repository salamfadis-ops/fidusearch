import {
  SectionContainer,
  SectionDescription,
  SectionEyebrow,
  SectionHeader,
  SectionTitle,
} from "@/components/layout/section-container";
import { Reveal, Stagger, StaggerItem } from "@/components/landing/landing-motion";
import { Button } from "@/components/ui/button";
import type { HowItWorksContent } from "@/types/landing";

type HowItWorksProps = {
  content: HowItWorksContent;
};

export function HowItWorks({ content }: HowItWorksProps) {
  return (
    <SectionContainer
      id={content.id}
      aria-labelledby={`${content.id}-title`}
      className="scroll-mt-20"
    >
      <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader>
            <SectionEyebrow>{content.eyebrow}</SectionEyebrow>
            <SectionTitle id={`${content.id}-title`}>{content.title}</SectionTitle>
            <SectionDescription>{content.description}</SectionDescription>
          </SectionHeader>
          <Button asChild className="mt-8">
            <a href={content.action.href}>
              {content.action.label}
              <span aria-hidden="true">→</span>
            </a>
          </Button>
        </Reveal>

        <Stagger className="relative" stagger={0.1}>
          <div
            aria-hidden="true"
            className="absolute top-10 bottom-10 left-5 w-px bg-gradient-to-b from-brand-300 via-border to-transparent sm:left-7"
          />
          {content.steps.map((step) => (
            <StaggerItem key={step.index} className="relative pb-6 last:pb-0">
              <article className="grid grid-cols-[2.5rem_1fr] gap-4 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
                <div className="relative z-10 grid size-10 place-items-center rounded-full border border-brand-300 bg-background font-mono text-xs font-semibold text-primary shadow-xs sm:size-14">
                  {step.index}
                </div>
                <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8">
                  <h3 className="text-xl font-semibold tracking-[-0.025em] text-foreground sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xl leading-7 text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </SectionContainer>
  );
}
