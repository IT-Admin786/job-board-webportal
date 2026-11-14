"use client";

import { Select } from "@/components/common/select";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

import { SelectWithLabelProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export const SelectWithLabel = ({
  label,
  labelProps,
  description,
  comboboxProps,
  comboInputProps,
  comboboxListProps,
  orientation = "vertical",
  containerClassName,
  required = false,
  isLoading,
  placeholder,
  loadingText,
  emptyText,
  onAddNew,
  addNewLabel,
  error,
  ref,
}: SelectWithLabelProps) => {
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
      {description && <FieldDescription>{description}</FieldDescription>}
      <div>
        <Select
          {...comboboxProps}
          ref={ref}
          isLoading={isLoading}
          comboInputProps={comboInputProps}
          comboboxListProps={comboboxListProps}
          addNewLabel={addNewLabel}
          onAddNew={onAddNew}
          loadingText={loadingText}
          emptyText={emptyText}
          placeholder={placeholder}
          isInvalid={Boolean(error)}
        />

        {error ? <FieldError className="mt-1">{error}</FieldError> : null}
      </div>
    </Field>
  );
};
