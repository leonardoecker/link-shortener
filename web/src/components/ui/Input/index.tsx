import { forwardRef, type InputHTMLAttributes } from "react";
import { tv } from "tailwind-variants/lite";
import { Icons } from "../icons";

const inputVariants = tv({
  slots: {
    wrapper: ["flex flex-col gap-1", "group"],

    label: [
      "text-xs",
      "font-semibold",
      "uppercase",
      "tracking-wide",
      "group-focus-within:text-blue-base",
    ],

    input: [
      "w-full",

      "h-12",

      "rounded-md",

      "border",

      "px-3",

      "text-md",
      "text-gray-600",

      "placeholder:text-gray-400",

      "transition-all",

      "focus:outline-none",
      "focus:ring-2",
      "focus:ring-blue-base/20",
    ],

    error: ["flex items-center gap-1", "text-sm", "text-danger"],
  },

  variants: {
    state: {
      default: {
        label: "text-gray-400",

        input: ["border-gray-300", "focus:border-blue-base"],
      },

      error: {
        label: "text-danger",

        input: ["border-danger", "focus:border-danger", "focus:ring-danger/20"],
      },
    },
  },

  defaultVariants: {
    state: "default",
  },
});

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  errorMessage?: string;
  state?: "default" | "error";
  prefix?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, errorMessage, prefix, state = "default", ...props }, ref) => {
    const styles = inputVariants({
      state,
    });

    return (
      <div className={styles.wrapper()}>
        <label className={styles.label()}>{label}</label>
        <div className="relative">
          {prefix && (
            <span
              className="
                pointer-events-none
                absolute
                left-3
                top-1/2
                -translate-y-1/2
                text-md
                text-gray-400
              "
            >
              {prefix}/
            </span>
          )}

          <input
            ref={ref}
            className={styles.input({
              className: prefix ? "pl-14" : "",
            })}
            aria-invalid={state === "error"}
            {...props}
          />
        </div>

        {state === "error" && errorMessage && (
          <span className={styles.error()}>
            <Icons.Warning size={12} />
            {errorMessage}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
