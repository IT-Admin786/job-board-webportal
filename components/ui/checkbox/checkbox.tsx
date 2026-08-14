import type { InputHTMLAttributes } from "react";

import { CheckIcon } from "@/components/ui/icon";

import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** Visible label text rendered next to the box. */
  label: string;
  /** Keep the label for assistive tech but hide it visually. */
  hideLabel?: boolean;
}

export function Checkbox({
  label,
  hideLabel = false,
  disabled = false,
  className,
  ...rest
}: CheckboxProps) {
  return (
    <label
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center gap-2 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50",
        className,
      )}
    >
      <input
        type="checkbox"
        className="peer sr-only"
        disabled={disabled}
        aria-label={hideLabel ? label : undefined}
        {...rest}
      />
      <span
        className="inline-flex size-5 shrink-0 items-center justify-center rounded-sm border border-border-strong bg-card text-primary-foreground transition-colors [&>svg]:opacity-0 peer-checked:border-primary peer-checked:bg-primary peer-checked:[&>svg]:opacity-100 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2"
        aria-hidden="true"
      >
        <CheckIcon size={14} />
      </span>
      {hideLabel ? null : (
        <span className="text-body-md text-foreground">{label}</span>
      )}
    </label>
  );
}
