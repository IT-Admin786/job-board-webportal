import { useId } from "react";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { InputWithLabelProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export const InputWithLabel = ({
  label,
  labelProps,
  inputProps,
  containerClassName,
  description,
  required = false,
  orientation,
  error,
}: InputWithLabelProps) => {
  const generatedId = useId();
  const inputId = inputProps.id ?? labelProps?.htmlFor ?? generatedId;

  return (
    <Field orientation={orientation} className={containerClassName}>
      <FieldLabel
        {...labelProps}
        htmlFor={inputId}
        required={required}
        className={cn("whitespace-nowrap", labelProps?.className)}
      >
        {label}
      </FieldLabel>
      {description !== undefined && description.length > 0 && (
        <FieldDescription>{description}</FieldDescription>
      )}
      <Input error={error} {...inputProps} id={inputId} />
    </Field>
  );
};
