import type { InputHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";
import { controlVariants, type ControlVariantsProps } from "./control-variants";

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size">,
    Pick<ControlVariantsProps, "size"> {
  /** Decorative leading icon (label comes from the associated <label>). */
  leadingIcon?: ReactNode;
  /** Marks the control invalid; pair with a visible message, not color only. */
  invalid?: boolean;
}

export function Input({
  leadingIcon,
  invalid = false,
  disabled = false,
  size,
  className,
  ...rest
}: InputProps) {
  return (
    <span
      className={cn(
        controlVariants({
          size,
          state: disabled ? "disabled" : invalid ? "invalid" : "default",
          multiline: false,
        }),
        className,
      )}
    >
      {leadingIcon ? (
        <span className="inline-flex shrink-0 text-muted-foreground">
          {leadingIcon}
        </span>
      ) : null}
      <input
        className="min-w-0 flex-1 border-none bg-transparent text-body-md text-foreground placeholder:text-muted-foreground focus:outline-none"
        disabled={disabled}
        aria-invalid={invalid || undefined}
        {...rest}
      />
    </span>
  );
}
