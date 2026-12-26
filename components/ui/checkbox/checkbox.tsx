import { Check } from "lucide-react";
import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";
import {
  checkboxIndicatorVariants,
  type CheckboxIndicatorVariantsProps,
} from "./checkbox-variants";

interface CheckboxProps
  extends
    Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size">,
    CheckboxIndicatorVariantsProps {
  /** Visible label text rendered next to the box. */
  label: string;
  /** Keep the label for assistive tech but hide it visually. */
  hideLabel?: boolean;
}

export function Checkbox({
  label,
  hideLabel = false,
  size,
  disabled = false,
  className,
  ...rest
}: CheckboxProps) {
  return (
    <div
      data-slot="checkbox"
      className={cn(
        "relative inline-flex min-h-11 w-fit items-center gap-2 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50",
        className,
      )}
    >
      <input
        type="checkbox"
        data-slot="checkbox-input"
        className="peer absolute inset-0 z-10 opacity-0 cursor-pointer disabled:cursor-not-allowed"
        disabled={disabled}
        aria-label={hideLabel ? label : undefined}
        {...rest}
      />
      <span
        data-slot="checkbox-indicator"
        className={checkboxIndicatorVariants({ size })}
        aria-hidden="true"
      >
        <Check />
      </span>
      {hideLabel ? null : (
        <span className="text-body-md text-foreground">{label}</span>
      )}
    </div>
  );
}
