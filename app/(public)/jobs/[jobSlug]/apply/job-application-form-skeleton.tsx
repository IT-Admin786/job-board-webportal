import { Card, Skeleton } from "@/components/ui";

/** Mirrors JobApplicationForm's layout so the skeleton matches the real content's size. */
export function JobApplicationFormSkeleton() {
  return (
    <>
      <Card
        as="header"
        edge="flush"
        padded="none"
        className="border-b md:py-3 flex-row justify-between"
        layout="container"
      >
        <div className="flex items-center gap-5">
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-5 w-56" />
            <Skeleton className="h-4 w-72" />
          </div>
        </div>
        <Skeleton className="h-5 w-32" />
      </Card>

      <Card className="space-y-8 mb-5">
        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-72" />
          </div>
          <Skeleton className="h-control-md w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-control-md w-full" />
        </section>

        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-80" />
          </div>
          <Skeleton className="h-12 w-full rounded-lg" />
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-control-md" />
            <Skeleton className="h-control-md" />
            <Skeleton className="h-control-md col-span-2" />
            <Skeleton className="h-control-md col-span-2" />
            <Skeleton className="h-control-md" />
            <Skeleton className="h-control-md" />
            <Skeleton className="h-6 w-64 col-span-2" />
          </div>
        </section>

        <div className="flex justify-end">
          <Skeleton className="h-control-md w-40" />
        </div>
      </Card>
    </>
  );
}
