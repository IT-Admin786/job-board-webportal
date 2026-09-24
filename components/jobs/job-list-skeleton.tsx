import { Skeleton } from "@/components/ui";

import { JobCardSkeleton } from "./job-card";

interface JobListSkeletonProps {
  count?: number;
}

/** Mirrors JobList's results header, card list, and pagination layout. */
export function JobListSkeleton({ count = 5 }: JobListSkeletonProps) {
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-6 w-28" />
        <Skeleton className="min-h-control-md w-48 rounded-md" />
      </div>

      <ul className="flex flex-col gap-3 mt-4" role="list">
        {Array.from({ length: count }, (_, index) => (
          <li key={index}>
            <JobCardSkeleton />
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-center gap-2">
        <Skeleton className="min-h-control-md w-20 rounded-md" />
        <Skeleton className="size-control-md rounded-md" />
        <Skeleton className="size-control-md rounded-md" />
        <Skeleton className="size-control-md rounded-md" />
        <Skeleton className="min-h-control-md w-20 rounded-md" />
      </div>
    </>
  );
}
