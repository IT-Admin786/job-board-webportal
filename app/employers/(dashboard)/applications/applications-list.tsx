"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";

import { CommonSelect, SearchInput } from "@/components/common";
import { ApplicationsTable } from "@/components/employer";
import { Pagination } from "@/components/jobs";
import { Card, CardContent } from "@/components/ui";

import { getEmployerApplicants, getEmployerJobPerformance } from "@/lib/api";
import {
  ALL_JOBS_FILTER_OPTION,
  APPLICANT_SORT_OPTIONS,
  APPLICATIONS_JOB_FILTER_LIMIT,
  APPLICATIONS_PAGE_LIMIT,
  DateFormat,
  DEFAULT_APPLICATION_FILTERS,
} from "@/lib/constants";
import { jobApplicationStatusSchema } from "@/lib/schemas";
import {
  ApplicantsQueryParams,
  ApplicationFilters,
  FilterOptionEnum,
} from "@/lib/types";
import { safeDateFormat } from "@/lib/utils";
import { useDebounce } from "@/hooks";
import { ApplicationsFilterDrawer } from "./applications-filter-drawer";

interface ApplicationsListProps {
  initialJobId?: string;
}

export function ApplicationsList({ initialJobId }: ApplicationsListProps) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<ApplicationFilters>({
    ...DEFAULT_APPLICATION_FILTERS,
    jobId: initialJobId ?? DEFAULT_APPLICATION_FILTERS.jobId,
  });
  const [sortValue, setSortValue] = useState(APPLICANT_SORT_OPTIONS[0].value);
  const [page, setPage] = useState(1);
  /** Matches the candidate's name or email. */
  const search = useDebounce({ value: query });
  const location = useDebounce({ value: filters.location });

  const sort =
    APPLICANT_SORT_OPTIONS.find(({ value }) => value === sortValue) ??
    APPLICANT_SORT_OPTIONS[0];
  const dateFrom = safeDateFormat(
    filters.dateFrom,
    DateFormat.DATE_IN_Y_M_D,
    null,
  );
  const dateTo = safeDateFormat(filters.dateTo, DateFormat.DATE_IN_Y_M_D, null);

  const { data: jobs } = useQuery({
    queryKey: ["employer-application-job-filter"],
    queryFn: async () => {
      const response = await getEmployerJobPerformance({
        limit: String(APPLICATIONS_JOB_FILTER_LIMIT),
      });

      return response.data ?? [];
    },
  });

  const jobOptions = [
    ALL_JOBS_FILTER_OPTION,
    ...(jobs ?? []).map((job) => ({
      value: job.jobId,
      label: `${job.title} (${job.totalApplicants})`,
    })),
  ];

  const queryParams = useMemo<ApplicantsQueryParams>(
    () => ({
      page: String(page),
      limit: String(APPLICATIONS_PAGE_LIMIT),
      search: search || undefined,
      jobId: filters.jobId === FilterOptionEnum.ALL ? undefined : filters.jobId,
      stage: jobApplicationStatusSchema.safeParse(filters.stage).data,
      location: location || undefined,
      dateFrom: dateFrom ?? undefined,
      dateTo: dateTo ?? undefined,
      sortBy: sort.sortBy,
      sortOrder: sort.sortOrder,
    }),
    [
      page,
      search,
      filters.jobId,
      filters.stage,
      location,
      dateFrom,
      dateTo,
      sort,
    ],
  );

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["employer-applications"],
    queryFn: async () => {
      const response = await getEmployerApplicants(queryParams);

      if (!response.success) {
        throw new Error(String(response.message));
      }

      return { applications: response.data ?? [], total: response.total ?? 0 };
    },
    enabled: false,
  });

  useEffect(() => {
    refetch();
  }, [refetch, queryParams]);

  const changeFilters = (changes: Partial<ApplicationFilters>) => {
    setFilters((current) => ({ ...current, ...changes }));
    setPage(1);
  };

  const applications = data?.applications ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.ceil(total / APPLICATIONS_PAGE_LIMIT);
  const firstShown = (page - 1) * APPLICATIONS_PAGE_LIMIT + 1;
  const lastShown = firstShown + applications.length - 1;
  const activeFilterCount = [
    filters.jobId !== FilterOptionEnum.ALL,
    filters.stage !== FilterOptionEnum.ALL,
    Boolean(location),
    Boolean(dateFrom || dateTo),
  ].filter(Boolean).length;
  const hasFilters = Boolean(search) || activeFilterCount > 0;

  const errorMessage = isError
    ? "Applications couldn't be loaded. Refresh the page to try again."
    : undefined;
  const emptyMessage = hasFilters
    ? "No applications match your search or filters."
    : "No one has applied to your jobs yet.";

  return (
    <div className="flex flex-col gap-5 p-4 md:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <div role="search" className="w-full sm:w-64">
          <SearchInput
            type="text"
            enterKeyHint="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            isNotEmpty={query.length > 0}
            onClear={() => {
              setQuery("");
              setPage(1);
            }}
            placeholder="Search candidates..."
            aria-label="Search candidates by name or email"
          />
        </div>
        <ApplicationsFilterDrawer
          jobOptions={jobOptions}
          filters={filters}
          activeFilterCount={activeFilterCount}
          onChange={changeFilters}
          onClear={() => changeFilters(DEFAULT_APPLICATION_FILTERS)}
        />
        <div className="flex items-center gap-2 sm:ml-auto">
          <span className="text-body-sm text-muted-foreground">Sort by:</span>
          <CommonSelect
            options={APPLICANT_SORT_OPTIONS}
            value={sortValue}
            onValueChange={(value) => {
              setSortValue(value);
              setPage(1);
            }}
            aria-label="Sort applications"
            className="w-44 bg-card"
          />
        </div>
      </div>

      <Card as="section" padded="none" raised className="overflow-hidden">
        <CardContent>
          <ApplicationsTable
            applications={applications}
            isLoading={isPending}
            errorMessage={errorMessage}
            emptyMessage={emptyMessage}
          />
        </CardContent>
      </Card>

      {total > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-body-sm text-muted-foreground">
            Showing {firstShown}–{lastShown} of {total} applications
          </p>
          {totalPages > 1 && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          )}
        </div>
      )}
    </div>
  );
}
