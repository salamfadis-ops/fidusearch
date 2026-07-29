import {
  SectionContainer,
  SectionDescription,
  SectionEyebrow,
  SectionHeader,
  SectionTitle,
} from "@/components/layout/section-container";
import { Reveal, Stagger, StaggerItem } from "@/components/landing/landing-motion";
import type { BenefitsContent } from "@/types/landing";

type BenefitsProps = {
  content: BenefitsContent;
};

export function Benefits({ content }: BenefitsProps) {
  return (
    <SectionContainer
      id={content.id}
      aria-labelledby={`${content.id}-title`}
      tone="surface"
      className="scroll-mt-20"
    >
      <Reveal>
        <SectionHeader>
          <SectionEyebrow>{content.eyebrow}</SectionEyebrow>
          <SectionTitle id={`${content.id}-title`}>{content.title}</SectionTitle>
          <SectionDescription>{content.description}</SectionDescription>
        </SectionHeader>
      </Reveal>

      <Stagger className="mt-12 grid gap-4 md:grid-cols-2" stagger={0.08}>
        {content.items.map((item) => (
          <StaggerItem key={item.index} className="h-full">
            <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-background p-6 transition-[border-color,box-shadow,transform] duration-300 ease-standard hover:-translate-y-1 hover:border-brand-300 hover:shadow-md sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-xs text-primary">{item.index}</span>
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-brand-200 transition-colors group-hover:bg-brand-400"
                />
              </div>
              <h3 className="mt-10 text-xl font-semibold tracking-[-0.025em] text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 leading-7 text-muted-foreground">{item.description}</p>
              <p className="mt-6 border-t border-border pt-4 text-sm font-medium text-primary">
                {item.proof}
              </p>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </SectionContainer>
  );
}
