import { Card, Skeleton } from "@/components/ui";

export function ApplicationDetailSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-6">
      <Card as="div" padded="md" className="flex items-start gap-4">
        <Skeleton className="size-14 rounded-lg" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-5 w-56" />
          <Skeleton className="h-4 w-72" />
          <Skeleton className="h-4 w-40" />
        </div>
      </Card>
      <Card as="div" padded="md" className="flex flex-col gap-4">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
      </Card>
      <Card as="div" padded="md" className="flex flex-col gap-4">
        <Skeleton className="h-5 w-52" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-16 w-full" />
      </Card>
    </div>
  );
}
