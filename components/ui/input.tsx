import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const inputVariants = cva(
  "border-input bg-surface text-foreground placeholder:text-muted-foreground/70 flex w-full min-w-0 border shadow-xs transition-[border-color,box-shadow,background-color] outline-none file:mr-3 file:border-0 file:bg-transparent file:font-medium file:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60 aria-invalid:border-danger aria-invalid:ring-3 aria-invalid:ring-danger/15",
  {
    variants: {
      controlSize: {
        sm: "h-8 rounded-sm px-2.5 text-sm",
        md: "h-10 rounded-md px-3 text-sm",
        lg: "h-12 rounded-md px-3.5 text-base",
      },
    },
    defaultVariants: {
      controlSize: "md",
    },
  },
);

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> &
  VariantProps<typeof inputVariants>;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, controlSize, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      data-slot="input"
      type={type}
      className={cn(inputVariants({ controlSize }), className)}
      {...props}
    />
  ),
);

Input.displayName = "Input";

export { inputVariants };
