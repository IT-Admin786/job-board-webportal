import { FieldError } from "@/components/ui/field";

import { InputProps } from "@/lib/types";
import { cn } from "@/lib/utils";
import { controlVariants } from "./control-variants";

export function Input({
  leadingIcon,
  invalid = false,
  disabled = false,
  size,
  className,
  error,
  ...rest
}: InputProps) {
  return (
    <label
      className={cn(
        controlVariants({
          size,
          state: disabled ? "disabled" : invalid ? "invalid" : "default",
          multiline: false,
        }),
        className,
      )}
    >
      {leadingIcon ? (
        <span className="inline-flex shrink-0 text-muted-foreground">
          {leadingIcon}
        </span>
      ) : null}
      <input
        className="min-w-0 flex-1 border-none bg-transparent text-body-md text-foreground placeholder:text-muted-foreground focus:outline-none"
        disabled={disabled}
        aria-invalid={invalid || undefined}
        {...rest}
      />
      {error && <FieldError>{error}</FieldError>}
    </label>
  );
}
