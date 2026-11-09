"use client";

import { useId, type Ref } from "react";

import {
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";

import type { ChoiceCardOption } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ChoiceCardGroupProps<T extends string> {
  options: ChoiceCardOption<T>[];
  value?: T | null;
  onValueChange: (value: T) => void;
  /** Visible group label. Pass `ariaLabel` instead when there is none. */
  label?: string;
  ariaLabel?: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  className?: string;
  /** Lands on the selected radio, or the first one, so forms can focus it. */
  ref?: Ref<HTMLInputElement>;
}

/** Radio group drawn as bordered cards, each with a title and helper text. */
export function ChoiceCardGroup<T extends string>({
  options,
  value,
  onValueChange,
  label,
  ariaLabel,
  description,
  required,
  disabled,
  error,
  className,
  ref,
}: ChoiceCardGroupProps<T>) {
  const name = useId();
  const focusIndex = Math.max(
    options.findIndex((option) => option.value === value),
    0,
  );

  return (
    <FieldSet aria-label={label ? undefined : ariaLabel} className="gap-2">
      {label && (
        <FieldLegend className="mb-2 text-label-md">
          {label}
          {required && <span className="ml-0.5 text-destructive">*</span>}
        </FieldLegend>
      )}
      {description && <FieldDescription>{description}</FieldDescription>}

      <div className={cn("grid gap-3 sm:grid-cols-2", className)}>
        {options.map((option, index) => {
          const isSelected = value === option.value;

          return (
            <FieldLabel
              key={option.value}
              className={cn(
                "cursor-pointer items-start gap-3 font-normal select-auto rounded-lg border-2 border-border p-4 transition-colors hover:border-border-strong has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50",
                isSelected &&
                  "border-primary bg-primary-subtle hover:border-primary",
              )}
            >
              <input
                ref={index === focusIndex ? ref : undefined}
                type="radio"
                className="peer sr-only"
                name={name}
                value={option.value}
                checked={isSelected}
                disabled={disabled}
                onChange={() => onValueChange(option.value)}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-border-strong bg-card peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2",
                  isSelected && "border-primary",
                )}
              >
                <span
                  className={cn(
                    "size-2.5 scale-0 rounded-full bg-primary transition-transform",
                    isSelected && "scale-100",
                  )}
                />
              </span>
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-body-md font-semibold text-foreground">
                  {option.label}
                </span>
                {option.description && (
                  <span className="text-body-sm text-muted-foreground">
                    {option.description}
                  </span>
                )}
              </span>
            </FieldLabel>
          );
        })}
      </div>

      {error && <FieldError>{error}</FieldError>}
    </FieldSet>
  );
}
