"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { RecentApplicantsTable } from "@/components/employer";
import { Card, CardTitle } from "@/components/ui";

import { getEmployerRecentApplicants } from "@/lib/api";
import { DASHBOARD_RECENT_APPLICANTS_LIMIT } from "@/lib/constants";

interface RecentApplicantsProps {
  /** Matches the candidate's name. */
  search?: string;
}

export function RecentApplicants({ search }: RecentApplicantsProps) {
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
        search,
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
      <div className="border-b border-border-subtle px-6 py-5">
        <CardTitle id="recent-applicants-heading" className="text-heading-sm">
          Recent Applicants
        </CardTitle>
      </div>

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
    </Card>
  );
}
