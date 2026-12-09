import { Skeleton } from "@/components/ui";

interface ReviewLoadingStateProps {
  label: string;
  isFullPage?: boolean;
}

export function ReviewLoadingState({
  label,
  isFullPage = false,
}: ReviewLoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col gap-5 md:gap-6"
    >
      <span className="sr-only">{label}</span>

      {isFullPage && (
        <>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-64 max-w-full" />
              <Skeleton className="h-4 w-40" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-9 w-28 rounded-lg" />
              <Skeleton className="h-9 w-28 rounded-lg" />
            </div>
          </div>

          <div className="flex gap-6 border-b border-border-subtle pb-3">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-6 w-24" />
            ))}
          </div>

          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-2">
              <Skeleton className="h-9 w-24 rounded-lg" />
              <Skeleton className="h-9 w-32 rounded-lg" />
              <Skeleton className="h-9 w-20 rounded-lg" />
              <Skeleton className="h-9 w-24 rounded-lg" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-9 w-40 rounded-lg" />
              <Skeleton className="h-9 w-40 rounded-lg" />
            </div>
          </div>
        </>
      )}

      <div className="flex gap-4 rounded-xl border border-border bg-card p-4 md:p-6">
        <Skeleton className="size-14 shrink-0 rounded-lg" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-6 w-48 max-w-full" />
          <Skeleton className="h-4 w-64 max-w-full" />
          <Skeleton className="h-4 w-56 max-w-full" />
          <div className="mt-1 flex gap-3">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-4 w-28" />
          </div>
        </div>
        <div className="hidden gap-2 md:flex">
          <Skeleton className="h-9 w-24 rounded-lg" />
          <Skeleton className="h-9 w-24 rounded-lg" />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
        <div className="flex flex-col gap-5 lg:col-span-2 lg:gap-6">
          {[4, 2, 2].map((rows, card) => (
            <div
              key={card}
              className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 md:px-7 md:py-6"
            >
              <Skeleton className="h-6 w-44" />
              {Array.from({ length: rows }, (_, row) => (
                <div key={row} className="grid grid-cols-2 gap-4">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 md:px-7 md:py-6">
          <Skeleton className="h-6 w-44" />
          <Skeleton className="h-20 w-full rounded-lg" />
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="flex flex-col gap-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
