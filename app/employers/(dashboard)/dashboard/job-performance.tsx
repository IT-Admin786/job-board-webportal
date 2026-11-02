"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { SearchInput } from "@/components/common";
import { JobPerformanceTable } from "@/components/employer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

import { getEmployerJobPerformance } from "@/lib/api";
import { DASHBOARD_JOB_PERFORMANCE_LIMIT } from "@/lib/constants";
import { useDebounce } from "@/hooks";

export function JobPerformance() {
  const [query, setQuery] = useState("");
  /** Matches the job title. */
  const search = useDebounce({ value: query });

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
        search: search || undefined,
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
      <CardHeader className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle px-6 py-5 text-body-md font-normal">
        <CardTitle id="job-performance-heading" className="text-heading-sm">
          Job Performance
        </CardTitle>
        <div role="search" className="flex items-center w-full sm:w-64 h-4">
          <SearchInput
            type="text"
            enterKeyHint="search"
            value={query}
            size="sm"
            onChange={(event) => setQuery(event.target.value)}
            isNotEmpty={query.length > 0}
            onClear={() => setQuery("")}
            placeholder="Search jobs..."
            aria-label="Search jobs by title"
          />
        </div>
      </CardHeader>

      <CardContent>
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
      </CardContent>
    </Card>
  );
}
