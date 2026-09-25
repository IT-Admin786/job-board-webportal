import { VariantProps } from "class-variance-authority";
import { Switch as RadixSwitch } from "radix-ui";

import { Field, FieldError, FieldLabel, Switch } from "@/components/ui";

import { FIELD_VARIANTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type SwitchInputProps = {
  label?: string;
  className?: string;
  switchClassName?: string;
  startLabel?: string;
  endLabel?: string;
  switchContainerClassName?: string;
  error?: string;
} & VariantProps<typeof FIELD_VARIANTS> &
  Omit<RadixSwitch.SwitchProps, "className">;

export function SwitchInput({
  label,
  orientation,
  className,
  switchClassName,
  switchContainerClassName,
  startLabel,
  endLabel,
  error,
  ...props
}: SwitchInputProps) {
  return (
    <Field orientation={orientation} className={className}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <div
        className={cn(
          "flex items-center gap-2 text-caption-md",
          switchContainerClassName,
        )}
      >
        {startLabel && (
          <span className="text-muted-foreground">{startLabel}</span>
        )}
        <Switch className={switchClassName} {...props} />
        {endLabel && <span className="text-muted-foreground">{endLabel}</span>}
      </div>
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
