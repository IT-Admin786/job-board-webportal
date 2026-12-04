import { Card, Skeleton } from "@/components/ui";

export function CandidateApplicationCardSkeleton() {
  return (
    <Card
      as="div"
      padded="md"
      aria-hidden="true"
      className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6"
    >
      <div className="flex flex-1 items-start gap-4">
        <Skeleton className="size-10 rounded-lg" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-3 w-32" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
      <div className="flex flex-col items-start gap-2 md:w-56 md:items-center">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-7 w-24 rounded-full" />
      </div>
      <div className="flex flex-col items-start gap-2 md:w-48 md:items-end">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-4 w-20" />
      </div>
    </Card>
  );
}
