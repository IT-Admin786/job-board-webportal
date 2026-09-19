import { Card, Skeleton } from "@/components/ui";

/** Mirrors JobDetailView's layout so the skeleton matches the real content's size. */
export function JobDetailViewSkeleton() {
  return (
    <main className="flex min-h-screen flex-1 flex-col bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex w-full max-w-app flex-col gap-4 px-6 py-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <Skeleton className="size-16 shrink-0 rounded-lg" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-6 w-64" />
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-48" />
            </div>
          </div>
          <Skeleton className="h-control-md w-32 shrink-0" />
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-app flex-col gap-6 p-6 lg:flex-row lg:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <Card>
            <div className="flex gap-2">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
            <Skeleton className="mt-3 h-6 w-32" />
          </Card>

          <Card>
            <Skeleton className="h-5 w-40" />
            <Skeleton className="mt-3 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-3/4" />
          </Card>

          <Card>
            <Skeleton className="h-5 w-40" />
            <Skeleton className="mt-3 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-5/6" />
          </Card>
        </div>

        <aside className="w-full lg:w-sm lg:shrink-0">
          <Card>
            <Skeleton className="h-6 w-24" />
            <Skeleton className="mt-3 h-4 w-32" />
          </Card>
        </aside>
      </div>
    </main>
  );
}
