import { FieldLabel, FieldSet } from "@/components/ui/field";

import { RadioOption } from "@/lib/types";
import { cn } from "@/lib/utils";
import { radioGroupVariants } from "./radio-group-variants";

interface RadioGroupProps {
  /** Shared `name` for the native radio inputs (one selection per group). */
  name: string;
  options: RadioOption[];
  value?: string | null;
  defaultValue?: string | null;
  /** Accessible group label; rendered via the wrapping fieldset legend. */
  legend?: string;
  /** Visually hide the legend while keeping it for assistive tech. */
  hideLegend?: boolean;
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  onValueChange?: (_value: string) => void;
  className?: string;
}

export function RadioGroup({
  name,
  options,
  value,
  defaultValue,
  legend,
  hideLegend = false,
  orientation = "vertical",
  disabled = false,
  onValueChange,
  className,
}: RadioGroupProps) {
  return (
    <FieldSet className={cn("m-0 min-w-0 border-0 p-0", className)}>
      {legend ? (
        <legend
          className={cn(
            "mb-2 text-label-md font-medium text-foreground",
            hideLegend && "sr-only",
          )}
        >
          {legend}
        </legend>
      ) : null}
      <div className={radioGroupVariants({ orientation })}>
        {options.map((option) => (
          <FieldLabel
            key={option.value}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50"
          >
            <input
              type="radio"
              className="peer sr-only"
              name={name}
              value={option.value}
              checked={value != null ? value === option.value : undefined}
              defaultChecked={
                value == null ? defaultValue === option.value : undefined
              }
              disabled={disabled}
              onChange={() => onValueChange?.(option.value)}
            />
            <span
              className="inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-border-strong bg-card transition-colors [&>span]:scale-0 [&>span]:transition-transform peer-checked:border-primary peer-checked:[&>span]:scale-100 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2"
              aria-hidden="true"
            >
              <span className="size-2.5 rounded-full bg-primary" />
            </span>
            <span className="text-body-md text-foreground">{option.label}</span>
          </FieldLabel>
        ))}
      </div>
    </FieldSet>
  );
}
