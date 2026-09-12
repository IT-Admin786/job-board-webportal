import { JobCardSkeleton } from "./job-card-skeleton";

interface JobCardListSkeletonProps {
  count?: number;
}

/** Grid of JobCardSkeleton placeholders, matching JobCard's list layout. */
export function JobCardListSkeleton({ count = 6 }: JobCardListSkeletonProps) {
  return (
    <ul className="flex flex-col gap-3 md:grid md:grid-cols-2" role="list">
      {Array.from({ length: count }, (_, index) => (
        <li key={index}>
          <JobCardSkeleton />
        </li>
      ))}
    </ul>
  );
}
