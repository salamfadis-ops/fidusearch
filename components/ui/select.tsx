import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type SelectHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const selectVariants = cva(
  "border-input bg-surface text-foreground w-full appearance-none border pr-10 shadow-xs transition-[border-color,box-shadow,background-color] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60 aria-invalid:border-danger aria-invalid:ring-3 aria-invalid:ring-danger/15",
  {
    variants: {
      controlSize: {
        sm: "h-8 rounded-sm pl-2.5 text-sm",
        md: "h-10 rounded-md pl-3 text-sm",
        lg: "h-12 rounded-md pl-3.5 text-base",
      },
    },
    defaultVariants: {
      controlSize: "md",
    },
  },
);

export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> &
  VariantProps<typeof selectVariants> & {
    wrapperClassName?: string;
  };

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ children, className, controlSize, wrapperClassName, ...props }, ref) => (
    <div data-slot="select-wrapper" className={cn("relative w-full", wrapperClassName)}>
      <select
        ref={ref}
        data-slot="select"
        className={cn(selectVariants({ controlSize }), className)}
        {...props}
      >
        {children}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
      >
        <path
          d="m6.5 8 3.5 3.5L13.5 8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  ),
);

Select.displayName = "Select";

export { selectVariants };
