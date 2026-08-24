import type { HTMLAttributes, LabelHTMLAttributes } from "react";

import { Label } from "@/components/ui/label";
import {
  fieldVariants,
  fieldLegendVariants,
  type FieldVariantsProps,
  type FieldLegendVariantsProps,
} from "@/components/ui/field/field-variants";

import { cn } from "@/lib/utils";

export function FieldSet({
  className,
  ...rest
}: HTMLAttributes<HTMLFieldSetElement>) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn("flex flex-col gap-4", className)}
      {...rest}
    />
  );
}

interface FieldLegendProps
  extends HTMLAttributes<HTMLLegendElement>,
    FieldLegendVariantsProps {}

export function FieldLegend({ className, variant, ...rest }: FieldLegendProps) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(fieldLegendVariants({ variant }), className)}
      {...rest}
    />
  );
}

interface FieldProps extends HTMLAttributes<HTMLDivElement>, FieldVariantsProps {
  invalid?: boolean;
}

export function Field({
  className,
  orientation,
  invalid = false,
  ...rest
}: FieldProps) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      data-invalid={invalid || undefined}
      className={cn(fieldVariants({ orientation }), className)}
      {...rest}
    />
  );
}

export function FieldLabel({
  className,
  ...rest
}: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <Label
      data-slot="field-label"
      className={cn(
        "group-data-[disabled=true]/field:opacity-50",
        className,
      )}
      {...rest}
    />
  );
}

export function FieldDescription({
  className,
  ...rest
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="field-description"
      className={cn(
        "text-caption font-normal leading-normal text-muted-foreground",
        className,
      )}
      {...rest}
    />
  );
}
