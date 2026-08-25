import { cn } from "@/lib/utils";
import { LabelProps } from "@/lib/types";

export function Label({
  className,
  children,
  required,
  ...rest
}: LabelProps) {
  return (
    <label
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-body-sm font-medium leading-none text-foreground select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50 group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50",
        className,
      )}
      {...rest}
    >
      {children}
      {required && <span className="text-destructive">*</span>}
    </label>
  );
}
