import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";

import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

const sectionVariants = cva("relative", {
  variants: {
    spacing: {
      none: "py-0",
      sm: "py-section-sm",
      md: "py-section-md",
      lg: "py-section-lg",
    },
    tone: {
      default: "bg-background text-foreground",
      surface: "bg-surface text-foreground",
      muted: "bg-surface-subtle text-foreground",
      inverse:
        "bg-neutral-950 text-white [&_[data-slot=section-description]]:text-neutral-300 [&_[data-slot=section-eyebrow]]:text-brand-300",
    },
  },
  defaultVariants: {
    spacing: "md",
    tone: "default",
  },
});

type SectionContainerProps = ComponentPropsWithoutRef<"section"> &
  VariantProps<typeof sectionVariants> & {
    containerClassName?: string;
    containerSize?: ComponentPropsWithoutRef<typeof Container>["size"];
  };

export function SectionContainer({
  children,
  className,
  containerClassName,
  containerSize,
  spacing,
  tone,
  ...props
}: SectionContainerProps) {
  return (
    <section
      data-slot="section-container"
      className={cn(sectionVariants({ spacing, tone }), className)}
      {...props}
    >
      <Container size={containerSize} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}

export function SectionHeader({
  className,
  ...props
}: ComponentPropsWithoutRef<"header">) {
  return (
    <header
      data-slot="section-header"
      className={cn("max-w-3xl", className)}
      {...props}
    />
  );
}

export function SectionEyebrow({ className, ...props }: ComponentPropsWithoutRef<"p">) {
  return (
    <p
      data-slot="section-eyebrow"
      className={cn(
        "text-xs font-semibold tracking-[0.16em] text-primary uppercase",
        className,
      )}
      {...props}
    />
  );
}

export function SectionTitle({ className, ...props }: ComponentPropsWithoutRef<"h2">) {
  return (
    <h2
      data-slot="section-title"
      className={cn(
        "mt-4 text-3xl font-semibold tracking-[-0.035em] text-balance sm:text-4xl lg:text-5xl",
        className,
      )}
      {...props}
    />
  );
}

export function SectionDescription({
  className,
  ...props
}: ComponentPropsWithoutRef<"p">) {
  return (
    <p
      data-slot="section-description"
      className={cn(
        "mt-5 text-lg leading-8 text-pretty text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { sectionVariants };
