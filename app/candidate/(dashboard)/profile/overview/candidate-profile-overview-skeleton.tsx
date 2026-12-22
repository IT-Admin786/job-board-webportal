import { Card, Skeleton } from "@/components/ui";

function SectionSkeleton() {
  return (
    <Card as="div" padded="md" className="flex flex-col gap-4">
      <Skeleton className="h-5 w-40" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
    </Card>
  );
}

export function CandidateProfileOverviewSkeleton() {
  return (
    <>
      <p role="status" className="sr-only">
        Loading your profile
      </p>
      <div aria-hidden="true" className="grid items-start gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6">
          <Card
            as="div"
            padded="md"
            className="flex flex-col items-center gap-4"
          >
            <Skeleton className="mb-2 size-32 rounded-full" />
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-16 w-full" />
          </Card>
          <Card as="div" padded="md" className="flex flex-col gap-4">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-14 w-full" />
          </Card>
        </div>
        <div className="flex flex-col gap-6 lg:col-span-2">
          <Card as="div" padded="md" className="flex flex-col gap-4">
            <Skeleton className="h-5 w-40" />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }, (_, index) => (
                <Skeleton key={index} className="h-10 w-full" />
              ))}
            </div>
          </Card>
          {Array.from({ length: 3 }, (_, index) => (
            <SectionSkeleton key={index} />
          ))}
        </div>
      </div>
    </>
  );
}
