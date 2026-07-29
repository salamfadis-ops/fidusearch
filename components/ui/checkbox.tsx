import { forwardRef, type InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "size"
> & {
  wrapperClassName?: string;
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, wrapperClassName, ...props }, ref) => (
    <span
      data-slot="checkbox-wrapper"
      className={cn(
        "relative inline-grid size-4 shrink-0 place-items-center",
        wrapperClassName,
      )}
    >
      <input
        ref={ref}
        data-slot="checkbox"
        type="checkbox"
        className={cn(
          "peer size-4 appearance-none rounded-[0.3125rem] border border-input bg-surface shadow-xs transition-[background-color,border-color,box-shadow] outline-none checked:border-primary checked:bg-primary focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger aria-invalid:ring-3 aria-invalid:ring-danger/15",
          className,
        )}
        {...props}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        className="pointer-events-none absolute size-3 text-primary-foreground opacity-0 transition-opacity peer-checked:opacity-100"
      >
        <path
          d="m4 8.25 2.5 2.5L12 5.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  ),
);

Checkbox.displayName = "Checkbox";
