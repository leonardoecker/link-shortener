import { type ComponentProps } from "react";
import { tv } from "tailwind-variants/lite";
import { Icons, type IconName } from "../icons";

const iconButtonVariants = tv({
  base: [
    "inline-flex items-center justify-center",
    "h-10 w-10",
    "rounded-md",
    "border border-gray-300",

    "bg-white",

    "text-gray-500",

    "transition-all",

    "hover:border-blue-base",
    "hover:text-blue-base",
    "hover:bg-gray-100",

    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-blue-base/20",
  ],
});

interface IconButtonProps extends ComponentProps<"button"> {
  icon: IconName;
}

export function IconButton({ className, icon, ...props }: IconButtonProps) {
  const Icon = Icons[icon];

  return (
    <button
      className={iconButtonVariants({
        className,
      })}
      {...props}
    >
      <Icon size={16} />
    </button>
  );
}
