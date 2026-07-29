import { SectionContainer } from "@/components/layout/section-container";
import { Reveal } from "@/components/landing/landing-motion";
import { Button } from "@/components/ui/button";
import { Cta, CtaActions, CtaContent, CtaDecoration } from "@/components/ui/cta";
import type { FinalCtaContent } from "@/types/landing";

type FinalCtaProps = {
  content: FinalCtaContent;
};

export function FinalCta({ content }: FinalCtaProps) {
  return (
    <SectionContainer
      id={content.id}
      aria-labelledby={`${content.id}-title`}
      spacing="lg"
      tone="surface"
      className="scroll-mt-20"
    >
      <Reveal>
        <Cta variant="brand" size="lg">
          <CtaDecoration />
          <div
            aria-hidden="true"
            className="absolute right-0 bottom-0 h-2/3 w-1/2 bg-gradient-to-tl from-brand-300/15 to-transparent"
          />
          <CtaContent>
            <p className="text-xs font-semibold tracking-[0.16em] text-brand-200 uppercase">
              {content.eyebrow}
            </p>
            <h2
              id={`${content.id}-title`}
              className="mt-4 max-w-4xl text-4xl font-semibold tracking-[-0.05em] text-balance text-white sm:text-5xl lg:text-6xl"
            >
              {content.title}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-pretty text-brand-100/80">
              {content.description}
            </p>
          </CtaContent>

          <CtaActions>
            <Button
              asChild
              size="lg"
              className="w-full bg-white text-neutral-950 hover:bg-neutral-100 sm:w-auto"
            >
              <a
                href={content.primaryAction.href}
                aria-label={content.primaryAction.ariaLabel}
              >
                {content.primaryAction.label}
                <span aria-hidden="true">→</span>
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full border-white/25 text-white hover:border-white/40 hover:bg-white/10 sm:w-auto"
            >
              <a href={content.secondaryAction.href}>{content.secondaryAction.label}</a>
            </Button>
          </CtaActions>

          <p className="relative z-10 mt-5 text-sm text-brand-100/70">
            {content.reassurance}
          </p>
        </Cta>
      </Reveal>
    </SectionContainer>
  );
}
