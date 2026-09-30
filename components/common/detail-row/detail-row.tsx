import { DETAIL_ROW_VALUE_VARIANTS } from "@/lib/constants";
import type { DetailRowProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export function DetailRow({
  label,
  value,
  variant,
  onClick,
  className,
  labelClassName,
  valueClassName,
}: DetailRowProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 py-1.5 text-body-sm",
        className,
      )}
    >
      <dt className={cn("font-medium text-muted-foreground", labelClassName)}>
        {label}
      </dt>
      <dd
        className={cn(DETAIL_ROW_VALUE_VARIANTS({ variant }), valueClassName)}
      >
        {onClick ? (
          <button type="button" onClick={onClick} className="cursor-pointer">
            {value}
          </button>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}
