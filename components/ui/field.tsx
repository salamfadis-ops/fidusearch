import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { Label, type LabelProps } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const fieldVariants = cva("group/field", {
  variants: {
    orientation: {
      vertical: "flex flex-col gap-2",
      horizontal:
        "grid gap-2 sm:grid-cols-[minmax(8rem,0.4fr)_1fr] sm:items-start sm:gap-4",
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
});

export type FieldProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof fieldVariants>;

export function Field({ className, orientation, ...props }: FieldProps) {
  return (
    <div
      data-slot="field"
      data-orientation={orientation ?? "vertical"}
      className={cn(fieldVariants({ orientation }), className)}
      {...props}
    />
  );
}

export type FieldLabelProps = LabelProps & {
  optional?: boolean;
};

export function FieldLabel({ children, className, optional, ...props }: FieldLabelProps) {
  return (
    <Label data-slot="field-label" className={className} {...props}>
      {children}
      {optional ? (
        <span className="text-xs font-normal text-muted-foreground">(optionnel)</span>
      ) : null}
    </Label>
  );
}

export function FieldControl({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="field-control"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  );
}

export function FieldDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="field-description"
      className={cn("text-xs leading-5 text-muted-foreground", className)}
      {...props}
    />
  );
}

export function FieldError({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  if (!children) return null;

  return (
    <p
      data-slot="field-error"
      role="alert"
      className={cn("text-xs leading-5 font-medium text-danger", className)}
      {...props}
    >
      {children}
    </p>
  );
}

export function FieldGroup({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="field-group"
      className={cn("flex flex-col gap-5", className)}
      {...props}
    />
  );
}

export { fieldVariants };
