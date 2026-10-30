"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { JobPerformanceTable } from "@/components/employer";
import { Card, CardTitle } from "@/components/ui";

import { getEmployerJobPerformance } from "@/lib/api";
import { DASHBOARD_JOB_PERFORMANCE_LIMIT } from "@/lib/constants";

interface JobPerformanceProps {
  /** Matches the job title. */
  search?: string;
}

export function JobPerformance({ search }: JobPerformanceProps) {
  const {
    data: jobs,
    isPending,
    isError,
  } = useQuery({
    queryKey: [
      "employer-job-performance",
      DASHBOARD_JOB_PERFORMANCE_LIMIT,
      search,
    ],
    queryFn: async () => {
      const response = await getEmployerJobPerformance({
        limit: String(DASHBOARD_JOB_PERFORMANCE_LIMIT),
        search,
      });

      if (!response.success) {
        throw new Error(String(response.message));
      }

      return response.data ?? [];
    },
    placeholderData: keepPreviousData,
  });

  const isEmpty = !isPending && !isError && jobs.length === 0;

  return (
    <Card
      as="section"
      padded="none"
      raised
      aria-labelledby="job-performance-heading"
      className="overflow-hidden m-4"
    >
      <div className="border-b border-border-subtle px-6 py-5">
        <CardTitle id="job-performance-heading" className="text-heading-sm">
          Job Performance
        </CardTitle>
      </div>

      {isError && (
        <p className="px-6 py-8 text-body-md text-destructive" role="alert">
          Job performance couldn&apos;t be loaded. Refresh the page to try
          again.
        </p>
      )}

      {isEmpty && (
        <p className="px-6 py-8 text-body-md text-muted-foreground">
          {search ? (
            <>No jobs match &ldquo;{search}&rdquo;.</>
          ) : (
            "You haven't posted any jobs yet."
          )}
        </p>
      )}

      {!isError && !isEmpty && (
        <JobPerformanceTable jobs={jobs ?? []} isLoading={isPending} />
      )}
    </Card>
  );
}
