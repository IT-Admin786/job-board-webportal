import type { LucideIcon } from "lucide-react";

import { Card, Skeleton } from "@/components/ui";

import { FALLBACK_VALUE } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface DashboardStatCardProps {
  label: string;
  value?: number;
  icon: LucideIcon;
  iconClassName: string;
  isLoading?: boolean;
}

export function DashboardStatCard({
  label,
  value,
  icon: Icon,
  iconClassName,
  isLoading = false,
}: DashboardStatCardProps) {
  return !isLoading ? (
    <Card padded="md" raised className="flex flex-col gap-3">
      <span
        className={cn(
          "inline-flex size-10 items-center justify-center rounded-full",
          iconClassName,
        )}
        aria-hidden="true"
      >
        <Icon className="size-5" />
      </span>
      <div className="flex flex-col gap-1">
        <span className="text-heading-lg font-bold text-foreground">
          {value?.toLocaleString() ?? FALLBACK_VALUE}
        </span>
        <span className="text-body-sm text-muted-foreground">{label}</span>
      </div>
    </Card>
  ) : (
    <DashboardStatCardSkeleton />
  );
}

const DashboardStatCardSkeleton = () => {
  return (
    <Card padded="md" raised className="flex flex-col gap-3">
      <span
        className={cn(
          "inline-flex size-10 items-center justify-center rounded-full",
        )}
        aria-hidden="true"
      >
        <Skeleton className="size-10 rounded-full" />
      </span>
      <div className="flex flex-col gap-1">
        <Skeleton className="h-4 w-10" />
        <Skeleton className="h-4 w-20" />
      </div>
    </Card>
  );
};
