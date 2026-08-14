import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export interface ToggleProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** Accessible label. Hidden visually when hideLabel is true. */
  label: string;
  hideLabel?: boolean;
}

export function Toggle({
  label,
  hideLabel = false,
  disabled = false,
  className,
  ...rest
}: ToggleProps) {
  return (
    <label
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center gap-3 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50",
        className,
      )}
    >
      <input
        type="checkbox"
        role="switch"
        className="peer sr-only"
        disabled={disabled}
        aria-label={hideLabel ? label : undefined}
        {...rest}
      />
      <span
        className="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-border-strong transition-colors peer-checked:bg-primary peer-checked:[&>span]:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2"
        aria-hidden="true"
      >
        <span className="absolute left-0.5 size-5 rounded-full bg-card shadow-sm transition-transform" />
      </span>
      {hideLabel ? null : (
        <span className="text-body-md text-foreground">{label}</span>
      )}
    </label>
  );
}
