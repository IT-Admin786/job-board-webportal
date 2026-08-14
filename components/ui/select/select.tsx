import type { ReactNode, SelectHTMLAttributes } from "react";

import { ChevronDownIcon } from "@/components/ui/icon";
import { controlVariants, type ControlVariantsProps } from "@/components/ui/input/control-variants";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size">,
    Pick<ControlVariantsProps, "size"> {
  options: SelectOption[];
  /** Decorative leading icon shown inside the control. */
  leadingIcon?: ReactNode;
  invalid?: boolean;
}

export function Select({
  options,
  leadingIcon,
  invalid = false,
  disabled = false,
  size,
  className,
  ...rest
}: SelectProps) {
  return (
    <span className={cn("relative inline-flex w-full items-center", className)}>
      {leadingIcon ? (
        <span className="pointer-events-none absolute left-3 inline-flex text-muted-foreground">
          {leadingIcon}
        </span>
      ) : null}
      <select
        className={cn(
          controlVariants({
            size,
            state: disabled ? "disabled" : invalid ? "invalid" : "default",
            multiline: false,
          }),
          "w-full cursor-pointer appearance-none pr-8 focus:outline-none disabled:cursor-not-allowed",
          leadingIcon && "pl-8",
        )}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        {...rest}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-3 inline-flex text-muted-foreground">
        <ChevronDownIcon size={18} />
      </span>
    </span>
  );
}
