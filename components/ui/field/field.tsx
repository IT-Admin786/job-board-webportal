import { useMemo, type HTMLAttributes } from "react";

import type {
  FieldLegendVariantsProps,
  FieldVariantsProps,
  LabelProps,
} from "@/lib/types";
import { Label } from "@/components/ui/label";

import { cn } from "@/lib/utils";
import { FIELD_LEGEND_VARIANTS, FIELD_VARIANTS } from "@/lib/constants";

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
  extends HTMLAttributes<HTMLLegendElement>, FieldLegendVariantsProps {}

export function FieldLegend({ className, variant, ...rest }: FieldLegendProps) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(FIELD_LEGEND_VARIANTS({ variant }), className)}
      {...rest}
    />
  );
}

interface FieldProps
  extends HTMLAttributes<HTMLDivElement>, FieldVariantsProps {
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
      className={cn(FIELD_VARIANTS({ orientation }), className)}
      {...rest}
    />
  );
}

export function FieldLabel({
  className,
  ...rest
}: LabelProps) {
  return (
    <Label
      data-slot="field-label"
      className={cn("group-data-[disabled=true]/field:opacity-50", className)}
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

export function FieldError({
  className,
  children,
  errors,
  ...props
}: React.ComponentProps<"div"> & {
  errors?: Array<{ message?: string } | undefined>;
}) {
  const content = useMemo(() => {
    if (children) {
      return children;
    }

    if (!errors?.length) {
      return null;
    }

    const uniqueErrors = [
      ...new Map(errors.map((error) => [error?.message, error])).values(),
    ];

    if (uniqueErrors?.length == 1) {
      return uniqueErrors[0]?.message;
    }

    return (
      <ul className="ml-4 flex list-disc flex-col gap-1">
        {uniqueErrors.map(
          (error, index) =>
            error?.message && <li key={index}>{error.message}</li>,
        )}
      </ul>
    );
  }, [children, errors]);

  if (!content) {
    return null;
  }

  return (
    <div
      role="alert"
      data-slot="field-error"
      className={cn("text-xs font-normal text-destructive", className)}
      {...props}
    >
      {content}
    </div>
  );
}

