import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1.5 whitespace-nowrap border font-medium transition-colors",
  {
    variants: {
      variant: {
        neutral: "border-border bg-muted text-foreground",
        primary: "border-primary/10 bg-brand-soft text-brand-soft-foreground",
        success: "border-success/10 bg-success-soft text-success-foreground",
        warning: "border-warning/10 bg-warning-soft text-warning-foreground",
        danger: "border-danger/10 bg-danger-soft text-danger-foreground",
        info: "border-info/10 bg-info-soft text-info-foreground",
        outline: "border-border bg-transparent text-muted-foreground",
      },
      size: {
        sm: "h-5 rounded-xs px-1.5 text-[0.6875rem]",
        md: "h-6 rounded-sm px-2 text-xs",
        lg: "h-7 rounded-sm px-2.5 text-sm",
      },
    },
    defaultVariants: {
      variant: "neutral",
      size: "md",
    },
  },
);

export type BadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants> & {
    dot?: boolean;
  };

export function Badge({
  children,
  className,
  dot = false,
  size,
  variant,
  ...props
}: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-variant={variant ?? "neutral"}
      className={cn(badgeVariants({ size, variant }), className)}
      {...props}
    >
      {dot ? (
        <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      ) : null}
      {children}
    </span>
  );
}

export { badgeVariants };
