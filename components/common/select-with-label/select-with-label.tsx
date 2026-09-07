"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { SelectWithLabelProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SelectWithLabel({
  label,
  labelProps,
  comboboxProps,
  comboInputProps,
  orientation,
  containerClassName,
  required = false,
  isLoading,
  placeholder,
  loadingText,
  emptyText,
  error,
}: SelectWithLabelProps) {
  const inputPlaceholder = isLoading ? loadingText : placeholder;

  return (
    <Field orientation={orientation} className={containerClassName}>
      {label ? (
        <FieldLabel
          {...labelProps}
          required={required}
          className={cn("whitespace-nowrap", labelProps?.className)}
        >
          {label}
        </FieldLabel>
      ) : null}
      <div>
        <Combobox
          modal
          itemToStringValue={(option) => option.label}
          disabled={isLoading}
          {...comboboxProps}
        >
          <ComboboxInput
            showClear
            invalid={!!error}
            {...comboInputProps}
            placeholder={inputPlaceholder}
            disabled={isLoading}
          />
          <ComboboxContent>
            <ComboboxEmpty>{emptyText || "No items found"}</ComboboxEmpty>
            <ComboboxList className="max-h-72">
              {(option) => (
                <ComboboxItem key={option.value} value={option}>
                  {option.label}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        {error ? <FieldError>{error}</FieldError> : null}
      </div>
    </Field>
  );
}
