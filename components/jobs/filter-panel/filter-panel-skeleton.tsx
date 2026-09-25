import { Skeleton } from "@/components/ui";

/** Mirrors FilterPanel's header, accordion groups, and salary range layout. */
export function FilterPanelSkeleton() {
  return (
    <>
      <div className="flex items-center justify-between">
        <Skeleton className="h-7 w-20" />
        <Skeleton className="min-h-control-sm w-16 rounded-md" />
      </div>

      <div className="flex flex-col gap-4">
        {Array.from({ length: 2 }, (_, groupIndex) => (
          <div
            key={groupIndex}
            className="flex flex-col gap-3 border-b border-border pb-4"
          >
            <Skeleton className="h-5 w-32" />
            <div className="flex flex-col gap-3">
              {Array.from({ length: 4 }, (_, optionIndex) => (
                <div key={optionIndex} className="flex items-center gap-2">
                  <Skeleton className="size-5 rounded-sm" />
                  <Skeleton className="h-4 w-24" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 border-t border-border pt-4">
        <Skeleton className="h-5 w-28" />
        <Skeleton className="h-2 w-full rounded-full" />
        <div className="flex w-full justify-between gap-2">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-16" />
        </div>
      </div>
    </>
  );
}
