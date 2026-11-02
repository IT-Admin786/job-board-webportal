"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { SearchInput } from "@/components/common";
import { RecentApplicantsTable } from "@/components/employer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

import { getEmployerRecentApplicants } from "@/lib/api";
import { DASHBOARD_RECENT_APPLICANTS_LIMIT } from "@/lib/constants";
import { useDebounce } from "@/hooks";

export function RecentApplicants() {
  const [query, setQuery] = useState("");
  /** Matches the candidate's name. */
  const search = useDebounce({ value: query });

  const {
    data: applicants,
    isPending,
    isError,
  } = useQuery({
    queryKey: [
      "employer-recent-applicants",
      DASHBOARD_RECENT_APPLICANTS_LIMIT,
      search,
    ],
    queryFn: async () => {
      const response = await getEmployerRecentApplicants({
        limit: String(DASHBOARD_RECENT_APPLICANTS_LIMIT),
        search: search || undefined,
      });

      if (!response.success) {
        throw new Error(String(response.message));
      }

      return response.data ?? [];
    },
    placeholderData: keepPreviousData,
  });

  const isEmpty = !isPending && !isError && applicants.length === 0;

  return (
    <Card
      as="section"
      padded="none"
      raised
      aria-labelledby="recent-applicants-heading"
      className="overflow-hidden m-4"
    >
      <CardHeader className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle px-6 py-5 text-body-md font-normal">
        <CardTitle id="recent-applicants-heading" className="text-heading-sm">
          Recent Applicants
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
            placeholder="Search applicants..."
            aria-label="Search applicants by name"
          />
        </div>
      </CardHeader>

      <CardContent>
        {isError && (
          <p className="px-6 py-8 text-body-md text-destructive" role="alert">
            Recent applicants couldn&apos;t be loaded. Refresh the page to try
            again.
          </p>
        )}

        {isEmpty && (
          <p className="px-6 py-8 text-body-md text-muted-foreground">
            {search ? (
              <>No applicants match &ldquo;{search}&rdquo;.</>
            ) : (
              "No one has applied to your jobs yet."
            )}
          </p>
        )}

        {!isError && !isEmpty && (
          <RecentApplicantsTable
            applicants={applicants ?? []}
            isLoading={isPending}
          />
        )}
      </CardContent>
    </Card>
  );
}
