import { Card, Skeleton } from "@/components/ui";

const JOB_ROW_COUNT = 2;
const STAT_TILE_COUNT = 3;

export function EmployerRecruitingOverviewSkeleton() {
  return (
    <>
      <Card
        as="div"
        padded="md"
        aria-hidden="true"
        className="flex flex-col gap-4"
      >
        <div className="flex items-center justify-between gap-3">
          <Skeleton className="h-5 w-full max-w-48" />
          <Skeleton className="h-control-sm w-28 shrink-0" />
        </div>
        <div className="flex flex-col divide-y divide-border-subtle">
          {Array.from({ length: JOB_ROW_COUNT }, (_, index) => (
            <div key={index} className="flex items-center gap-3 py-3">
              <Skeleton className="size-10 shrink-0 rounded-lg" />
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-full max-w-56" />
                <Skeleton className="h-3 w-full max-w-72" />
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card
        as="div"
        padded="md"
        aria-hidden="true"
        className="flex flex-col gap-4"
      >
        <Skeleton className="h-5 w-full max-w-56" />
        <div className="grid gap-4 sm:grid-cols-3">
          {Array.from({ length: STAT_TILE_COUNT }, (_, index) => (
            <Skeleton key={index} className="h-20 w-full" />
          ))}
        </div>
      </Card>
    </>
  );
}
