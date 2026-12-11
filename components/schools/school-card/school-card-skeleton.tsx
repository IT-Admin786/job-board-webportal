import { Card, Skeleton } from "@/components/ui";

/** Mirrors SchoolCard's layout so the loading grid matches the real content's size. */
export function SchoolCardSkeleton() {
  return (
    <Card padded="none" className="flex h-full flex-col overflow-hidden">
      <div className="relative">
        <Skeleton className="h-32 w-full rounded-none" />
        <Skeleton className="absolute -bottom-6 left-4 size-12 rounded-lg ring-4 ring-card" />
      </div>

      <div className="flex flex-1 flex-col gap-3 px-4 pb-4 pt-9">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-8 w-full" />
        <div className="flex gap-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-20" />
        </div>
        <div className="grid grid-cols-2 gap-3 border-t border-border pt-3">
          <Skeleton className="h-9 w-20" />
          <Skeleton className="h-9 w-20" />
        </div>
        <Skeleton className="min-h-control-sm w-full rounded-lg" />
      </div>
    </Card>
  );
}
