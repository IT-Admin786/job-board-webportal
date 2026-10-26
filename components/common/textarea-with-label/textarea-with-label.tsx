import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

import { TextareaWithLabelProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export const TextareaWithLabel = ({
  label,
  labelProps,
  textareaProps,
  containerClassName,
  description,
  required = false,
  orientation,
  error,
}: TextareaWithLabelProps) => {
  return (
    <Field orientation={orientation} className={containerClassName}>
      <FieldLabel
        {...labelProps}
        required={required}
        className={cn("whitespace-nowrap", labelProps?.className)}
      >
        {label}
      </FieldLabel>
      {description && <FieldDescription>{description}</FieldDescription>}
      <Textarea {...textareaProps} />
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
};
