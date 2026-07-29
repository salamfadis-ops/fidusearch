import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const ctaVariants = cva("relative isolate overflow-hidden border", {
  variants: {
    variant: {
      default: "border-border bg-surface text-foreground shadow-sm",
      brand:
        "border-transparent bg-primary text-primary-foreground shadow-lg [&_[data-slot=cta-description]]:text-primary-foreground/75 [&_[data-slot=cta-eyebrow]]:text-primary-foreground/70",
      dark: "border-white/10 bg-neutral-950 text-white shadow-lg [&_[data-slot=cta-description]]:text-neutral-300 [&_[data-slot=cta-eyebrow]]:text-brand-300",
      subtle: "border-border/70 bg-surface-subtle text-foreground shadow-none",
    },
    size: {
      sm: "rounded-xl p-6 sm:p-8",
      md: "rounded-2xl p-8 sm:p-10 lg:p-12",
      lg: "rounded-3xl p-8 sm:p-12 lg:p-16",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

export type CtaProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof ctaVariants>;

export function Cta({ className, size, variant, ...props }: CtaProps) {
  return (
    <div
      data-slot="cta"
      data-variant={variant ?? "default"}
      className={cn(ctaVariants({ size, variant }), className)}
      {...props}
    />
  );
}

export function CtaContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="cta-content"
      className={cn("relative z-10 max-w-3xl", className)}
      {...props}
    />
  );
}

export function CtaEyebrow({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="cta-eyebrow"
      className={cn(
        "text-xs font-semibold tracking-[0.16em] text-primary uppercase",
        className,
      )}
      {...props}
    />
  );
}

export function CtaTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      data-slot="cta-title"
      className={cn(
        "mt-3 text-3xl font-semibold tracking-[-0.035em] text-balance sm:text-4xl",
        className,
      )}
      {...props}
    />
  );
}

export function CtaDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="cta-description"
      className={cn(
        "mt-4 max-w-2xl text-base leading-7 text-pretty text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function CtaActions({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="cta-actions"
      className={cn("relative z-10 mt-7 flex flex-wrap items-center gap-3", className)}
      {...props}
    />
  );
}

export function CtaDecoration({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="cta-decoration"
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-current opacity-[0.06] blur-3xl",
        className,
      )}
      {...props}
    />
  );
}

export { ctaVariants };
