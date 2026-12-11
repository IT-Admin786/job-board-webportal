import { Skeleton } from "@/components/ui";

import { SCHOOL_JOBS_PAGE_LIMIT } from "@/lib/constants";

interface SchoolOpenJobsSkeletonProps {
  /** Also stand in for the heading, while the whole section is still loading on the server. */
  hasHeading?: boolean;
}

export function SchoolOpenJobsSkeleton({
  hasHeading = false,
}: SchoolOpenJobsSkeletonProps) {
  return (
    <div className="flex flex-col gap-4">
      {hasHeading && (
        <div className="flex flex-col gap-2">
          <Skeleton className="h-7 w-64" />
          <Skeleton className="h-5 w-48" />
        </div>
      )}
      <ul
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        aria-label="Loading open roles"
        aria-busy="true"
      >
        {Array.from({ length: SCHOOL_JOBS_PAGE_LIMIT }, (_, index) => (
          <li key={index}>
            <Skeleton className="h-48 w-full rounded-xl" />
          </li>
        ))}
      </ul>
    </div>
  );
}
