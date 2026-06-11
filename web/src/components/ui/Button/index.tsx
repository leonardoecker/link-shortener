import { Slot } from "@radix-ui/react-slot";
import { type ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants/lite";

const buttonVariants = tv({
  base: [
    "inline-flex items-center justify-center gap-2",
    "rounded-md",
    "font-semibold",
    "text-md",
    "transition-all",
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-blue-base/20",
    "disabled:pointer-events-none",
    "cursor-pointer",
  ],

  variants: {
    variant: {
      primary: [
        "bg-blue-base",
        "text-white",
        "hover:bg-blue-dark",
        "disabled:bg-gray-200",
        "disabled:text-gray-400",
      ],
      secondary: [
        "bg-gray-200",
        "text-gray-500",
        "hover:border-gray-200",
        "disabled:border-gray-200",
        "disabled:text-gray-400",
      ],
    },
    size: {
      sm: "h-8 px-3",
      md: "h-10 px-4",
      lg: "h-12 px-6",
    },
    fullWidth: {
      true: "w-full",
    },
  },

  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

export interface ButtonProps
  extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({
  asChild,
  variant,
  size,
  fullWidth,
  className,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot : "button";

  return (
    <Component
      className={buttonVariants({
        variant,
        size,
        fullWidth,
        className,
      })}
      {...props}
    />
  );
}
