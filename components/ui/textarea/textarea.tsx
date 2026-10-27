import { controlVariants } from "@/components/ui/input/control-variants";

import { TextareaProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Textarea({
  invalid = false,
  disabled = false,
  size,
  className,
  ...rest
}: TextareaProps) {
  return (
    <textarea
      className={cn(
        controlVariants({
          size,
          state: disabled ? "disabled" : invalid ? "invalid" : "default",
          multiline: true,
        }),
        "w-full resize-y placeholder:text-muted-foreground focus:outline-none",
        className,
      )}
      disabled={disabled}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
}
