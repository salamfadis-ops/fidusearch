import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const separatorVariants = cva("shrink-0 bg-border", {
  variants: {
    orientation: {
      horizontal: "h-px w-full",
      vertical: "h-full w-px self-stretch",
    },
  },
  defaultVariants: {
    orientation: "horizontal",
  },
});

export type SeparatorProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof separatorVariants> & {
    decorative?: boolean;
  };

export function Separator({
  className,
  decorative = true,
  orientation,
  ...props
}: SeparatorProps) {
  return (
    <div
      data-slot="separator"
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : (orientation ?? "horizontal")}
      className={cn(separatorVariants({ orientation }), className)}
      {...props}
    />
  );
}

export { separatorVariants };
