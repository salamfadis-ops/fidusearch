import {
  SectionContainer,
  SectionDescription,
  SectionEyebrow,
  SectionHeader,
  SectionTitle,
} from "@/components/layout/section-container";
import { Reveal, Stagger, StaggerItem } from "@/components/landing/landing-motion";
import type { FaqContent } from "@/types/landing";

type FaqProps = {
  content: FaqContent;
};

export function Faq({ content }: FaqProps) {
  return (
    <SectionContainer
      id={content.id}
      aria-labelledby={`${content.id}-title`}
      className="scroll-mt-20"
    >
      <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <Reveal>
          <SectionHeader>
            <SectionEyebrow>{content.eyebrow}</SectionEyebrow>
            <SectionTitle id={`${content.id}-title`}>{content.title}</SectionTitle>
            <SectionDescription>{content.description}</SectionDescription>
          </SectionHeader>
        </Reveal>

        <Stagger className="divide-y divide-border border-y border-border" stagger={0.06}>
          {content.items.map((item) => (
            <StaggerItem key={item.question}>
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-ring/20 focus-visible:outline-none [&::-webkit-details-marker]:hidden">
                  <span className="text-base font-semibold tracking-[-0.01em] text-foreground sm:text-lg">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-lg text-primary transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                  <span className="sr-only">{content.expandLabel}</span>
                </summary>
                <div className="pr-12 pb-6">
                  <p className="max-w-2xl leading-7 text-muted-foreground">
                    {item.answer}
                  </p>
                </div>
              </details>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </SectionContainer>
  );
}
