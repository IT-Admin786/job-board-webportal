import { Card, Skeleton } from "@/components/ui";

import { EmployerRecruitingOverviewSkeleton } from "./employer-recruiting-overview-skeleton";

const BASIC_INFORMATION_FACT_COUNT = 5;
const BACKGROUND_ROW_COUNT = 3;

export function EmployerProfileOverviewSkeleton() {
  return (
    <>
      <p role="status" className="sr-only">
        Loading your profile
      </p>
      <div className="grid items-start gap-6 lg:grid-cols-3">
        <div aria-hidden="true" className="flex min-w-0 flex-col gap-6">
          <Card
            as="div"
            padded="md"
            className="flex flex-col items-center gap-3"
          >
            <Skeleton className="size-28 rounded-full" />
            <Skeleton className="h-6 w-full max-w-40" />
            <Skeleton className="h-4 w-full max-w-48" />
            <Skeleton className="h-4 w-full max-w-36" />
          </Card>
          <Card as="div" padded="md" className="flex flex-col gap-4">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-14 w-full" />
          </Card>
          <Card as="div" padded="md" className="flex flex-col gap-4">
            <Skeleton className="h-5 w-full max-w-40" />
            <Skeleton className="h-24 w-full" />
          </Card>
        </div>
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
          <Card
            as="div"
            padded="md"
            aria-hidden="true"
            className="flex flex-col gap-4"
          >
            <Skeleton className="h-5 w-full max-w-40" />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from(
                { length: BASIC_INFORMATION_FACT_COUNT },
                (_, index) => (
                  <Skeleton key={index} className="h-10 w-full" />
                ),
              )}
            </div>
          </Card>
          <EmployerRecruitingOverviewSkeleton />
          <Card
            as="div"
            padded="md"
            aria-hidden="true"
            className="flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-3">
              <Skeleton className="h-5 w-full max-w-48" />
              <Skeleton className="h-control-sm w-36 shrink-0" />
            </div>
            {Array.from({ length: BACKGROUND_ROW_COUNT }, (_, index) => (
              <Skeleton key={index} className="h-4 w-full max-w-96" />
            ))}
          </Card>
        </div>
      </div>
    </>
  );
}
