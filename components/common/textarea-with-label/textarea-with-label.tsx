import { useId } from "react";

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
  const generatedId = useId();
  const textareaId = textareaProps.id ?? labelProps?.htmlFor ?? generatedId;

  return (
    <Field orientation={orientation} className={containerClassName}>
      <FieldLabel
        {...labelProps}
        htmlFor={textareaId}
        required={required}
        className={cn("whitespace-nowrap", labelProps?.className)}
      >
        {label}
      </FieldLabel>
      {description && <FieldDescription>{description}</FieldDescription>}
      <Textarea {...textareaProps} id={textareaId} />
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
};
