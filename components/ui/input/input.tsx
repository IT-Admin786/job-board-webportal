import { FieldError } from "@/components/ui/field";

import { InputProps } from "@/lib/types";
import { cn } from "@/lib/utils";
import { controlVariants } from "./control-variants";

export function Input({
  leadingIcon,
  trailingIcon,
  invalid = false,
  disabled = false,
  containerClassName,
  inputClassName,
  size,
  className,
  error,
  value,
  children,
  ...rest
}: InputProps) {
  return (
    <div className={cn("space-y-2 relative", containerClassName)}>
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
          className={cn(
            "min-w-0 flex-1 border-none bg-transparent text-body-md text-foreground placeholder:text-muted-foreground focus:outline-none",
            inputClassName,
          )}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          value={value === null ? "" : value}
          {...rest}
        />
        {trailingIcon ? (
          <span className="inline-flex shrink-0 text-muted-foreground">
            {trailingIcon}
          </span>
        ) : null}
      </label>
      {error && <FieldError>{error}</FieldError>}
      {children}
    </div>
  );
}
