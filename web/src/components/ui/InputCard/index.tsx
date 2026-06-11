import { Slot } from "@radix-ui/react-slot";
import type { PropsWithChildren } from "react";

interface InputCardProps {
  asChild?: boolean;
}

export function InputCard({
  asChild,
  children,
}: PropsWithChildren<InputCardProps>) {
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      className="
        flex
        w-full
        flex-col
        gap-6
        rounded-lg
        bg-gray-100
        p-6
        md:px-12
        md:py-8
      "
    >
      {children}
    </Comp>
  );
}
