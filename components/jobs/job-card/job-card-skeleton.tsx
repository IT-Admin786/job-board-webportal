import { Card, Skeleton } from "@/components/ui";

/** Mirrors JobCard's layout so the skeleton grid matches the real content's size. */
export function JobCardSkeleton() {
  return (
    <Card layout="container">
      <div className="flex items-start gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <Skeleton className="size-10 shrink-0 rounded-lg" />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Skeleton className="h-5 w-3/4" />
          </div>
        </div>
      </div>

      <Skeleton className="h-4 w-24" />

      <div className="flex flex-col items-start gap-3 mobile:flex-row mobile:items-center mobile:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
        <Skeleton className="h-5 w-20" />
      </div>
    </Card>
  );
}
