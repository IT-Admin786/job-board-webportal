import { Button, CloseIcon } from "@/components/ui";
import type { ActiveFilter } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ActiveFiltersProps {
  filters: ActiveFilter[];
  onRemove?: (_id: string) => void;
  onClearAll?: () => void;
  className?: string;
}

export function ActiveFilters({
  filters,
  onRemove,
  onClearAll,
  className,
}: ActiveFiltersProps) {
  if (filters.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <span
        id="active-filters-label"
        className="text-body-sm font-semibold text-muted-foreground"
      >
        Active Filters:
      </span>
      <ul
        className="flex flex-wrap items-center gap-2"
        role="list"
        aria-labelledby="active-filters-label"
      >
        {filters.map((filter) => (
          <li
            key={filter.id}
            className="inline-flex min-h-8 items-center gap-1 rounded-full border border-primary bg-primary-subtle py-0 pl-3 pr-2 text-body-sm font-medium text-primary"
          >
            {filter.label}
            <Button
              type="button"
              className="inline-flex items-center justify-center rounded-full text-inherit hover:bg-primary-100 min-h-fit"
              aria-label={`Remove ${filter.label} filter`}
              onClick={() => onRemove?.(filter.id)}
              variant="link"
            >
              <CloseIcon size={14} />
            </Button>
          </li>
        ))}
      </ul>
      <Button
        type="button"
        className="min-h-8 text-(length:--text-body-sm) font-semibold"
        onClick={onClearAll}
        variant="tertiary"
        size="sm"
      >
        Clear all
      </Button>
    </div>
  );
}
