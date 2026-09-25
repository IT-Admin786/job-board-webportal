import { Card, Skeleton } from "@/components/ui";

interface HomeStatsSkeletonProps {
  count?: number;
}

export function HomeStatsSkeleton({ count = 3 }: HomeStatsSkeletonProps) {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {Array.from({ length: count }, (_, index) => (
        <Card
          key={index}
          as="div"
          raised
          align="center"
          className="flex-col-reverse"
        >
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-7 w-16" />
          <Skeleton className="size-10 rounded-full" />
        </Card>
      ))}
    </div>
  );
}
