import { Skeleton } from "@/components/ui";

/** Mirrors JobCategoryCard's layout so the skeleton grid matches the real content's size. */
export function JobCategoryCardSkeleton() {
  return (
    <div className="flex flex-col items-center gap-2">
      <Skeleton className="size-48 rounded-full" />
      <Skeleton className="h-4 w-20" />
    </div>
  );
}

interface JobCategoryListSkeletonProps {
  count?: number;
}

export function JobCategoryListSkeleton({
  count = 5,
}: JobCategoryListSkeletonProps) {
  return (
    <div className="max-w-5xl grid grid-cols-1 mx-auto gap-12 md:grid-cols-5">
      {Array.from({ length: count }, (_, index) => (
        <JobCategoryCardSkeleton key={index} />
      ))}
    </div>
  );
}
