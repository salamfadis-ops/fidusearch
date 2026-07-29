import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const headingVariants = cva("text-foreground font-semibold text-balance", {
  variants: {
    size: {
      sm: "text-xl leading-7 tracking-[-0.015em]",
      md: "text-heading-4",
      lg: "text-heading-3",
      xl: "text-heading-2",
      "2xl": "text-heading-1",
      display: "text-display",
    },
  },
  defaultVariants: {
    size: "lg",
  },
});

type HeadingElement = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export type HeadingProps = ComponentPropsWithoutRef<"h2"> &
  VariantProps<typeof headingVariants> & {
    as?: HeadingElement;
  };

export function Heading({
  as: Component = "h2",
  className,
  size,
  ...props
}: HeadingProps) {
  return (
    <Component
      data-slot="heading"
      className={cn(headingVariants({ size }), className)}
      {...props}
    />
  );
}

const textVariants = cva("text-pretty", {
  variants: {
    size: {
      xs: "text-xs leading-5",
      sm: "text-sm leading-6",
      md: "text-base leading-7",
      lg: "text-lg leading-8",
      xl: "text-xl leading-8",
    },
    tone: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      inherit: "text-inherit",
    },
  },
  defaultVariants: {
    size: "md",
    tone: "default",
  },
});

type TextElement = "p" | "span" | "div";

export type TextProps = ComponentPropsWithoutRef<"p"> &
  VariantProps<typeof textVariants> & {
    as?: TextElement;
  };

export function Text({
  as: Component = "p",
  className,
  size,
  tone,
  ...props
}: TextProps) {
  return (
    <Component
      data-slot="text"
      className={cn(textVariants({ size, tone }), className)}
      {...props}
    />
  );
}

export function Eyebrow({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="eyebrow"
      className={cn(
        "text-xs font-semibold tracking-[0.16em] text-primary uppercase",
        className,
      )}
      {...props}
    />
  );
}

export function InlineCode({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <code
      data-slot="inline-code"
      className={cn(
        "rounded-xs border border-border bg-muted px-1.5 py-0.5 font-mono text-[0.875em] text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { headingVariants, textVariants };
