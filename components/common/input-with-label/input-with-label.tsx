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
  return (
    <Field orientation={orientation} className={containerClassName}>
      <FieldLabel
        {...labelProps}
        required={required}
        className={cn("whitespace-nowrap", labelProps?.className)}
      >
        {label}
      </FieldLabel>
      {description && (
          <FieldDescription>{description}</FieldDescription>
      )}
      <Input
        error={error}
        {...inputProps}
      />
    </Field>
  );
};

