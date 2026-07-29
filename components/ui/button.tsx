import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-standard focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-xs hover:bg-primary-hover active:bg-primary-active",
        secondary:
          "border-border-strong bg-surface text-foreground shadow-xs border hover:bg-muted",
        outline:
          "border-border bg-transparent text-foreground border hover:bg-muted hover:border-border-strong",
        ghost: "text-foreground shadow-none hover:bg-muted",
        destructive:
          "bg-danger text-white shadow-xs hover:bg-danger-hover focus-visible:border-danger focus-visible:ring-danger/20",
        link: "text-primary underline-offset-4 shadow-none hover:underline",
      },
      size: {
        xs: "h-7 rounded-sm px-2.5 text-xs [&_svg]:size-3.5",
        sm: "h-8 rounded-sm px-3 text-sm [&_svg]:size-4",
        md: "h-10 rounded-md px-4 text-sm [&_svg]:size-4",
        lg: "h-12 rounded-md px-5 text-base [&_svg]:size-5",
        iconSm: "size-8 rounded-sm p-0 [&_svg]:size-4",
        icon: "size-10 rounded-md p-0 [&_svg]:size-4",
        iconLg: "size-12 rounded-md p-0 [&_svg]:size-5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      asChild = false,
      className,
      disabled,
      size,
      tabIndex,
      type = "button",
      variant,
      ...props
    },
    ref,
  ) => {
    const Component = asChild ? Slot : "button";

    return (
      <Component
        ref={ref}
        data-slot="button"
        data-variant={variant ?? "primary"}
        data-size={size ?? "md"}
        aria-disabled={asChild && disabled ? true : undefined}
        disabled={asChild ? undefined : disabled}
        tabIndex={asChild && disabled ? -1 : tabIndex}
        className={cn(buttonVariants({ size, variant }), className)}
        type={asChild ? undefined : type}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export { buttonVariants };
