"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { CommonSelect, ConfirmModal, SearchInput } from "@/components/common";
import { EmployerJobsTable } from "@/components/employer";
import { Pagination } from "@/components/jobs";
import { Card, CardContent } from "@/components/ui";

import { getEmployerJobPerformance } from "@/lib/api";
import {
  DEFAULT_EMPLOYER_JOB_FILTERS,
  EMPLOYER_JOB_SORT_OPTIONS,
  EMPLOYER_JOBS_PAGE_LIMIT,
} from "@/lib/constants";
import { jobStatusSchema } from "@/lib/schemas";
import {
  EmployerJobFilters,
  EmployerJobsQueryParams,
  FilterOptionEnum,
  JobPerformanceQueryParams,
  JobPerformanceSortByEnum,
} from "@/lib/types";
import { parseEmployerJobsSearchParams } from "@/lib/utils";
import { useDebounce, useEmployerJobActions, useQueryParams } from "@/hooks";
import { JobsFilterDrawer } from "./jobs-filter-drawer";

export function JobsList() {
  const { searchParams, setParamsQuietly } =
    useQueryParams<EmployerJobsQueryParams>();
  const [initialState] = useState(() =>
    parseEmployerJobsSearchParams(searchParams),
  );
  const [query, setQuery] = useState(initialState.search);
  const [filters, setFilters] = useState(initialState.filters);
  const [sortBy, setSortBy] = useState(initialState.sortBy);
  const [page, setPage] = useState(initialState.page);
  const search = useDebounce({ value: query });
  const { getActions, confirmModalProps } = useEmployerJobActions();

  const status = jobStatusSchema.safeParse(filters.status).data;
  const queryParams: JobPerformanceQueryParams = {
    page: String(page),
    limit: String(EMPLOYER_JOBS_PAGE_LIMIT),
    search: search || undefined,
    status,
    sortBy,
  };

  const { data, isPending, isError } = useQuery({
    queryKey: ["employer-jobs", queryParams],
    queryFn: async () => {
      const response = await getEmployerJobPerformance(queryParams);

      if (!response.success) {
        throw new Error(String(response.message));
      }

      return { jobs: response.data ?? [], total: response.total ?? 0 };
    },
    placeholderData: keepPreviousData,
  });

  const changeQuery = (value: string) => {
    setQuery(value);
    setPage(1);
    setParamsQuietly({ search: value.trim() || null, page: null });
  };

  const changeFilters = (changes: Partial<EmployerJobFilters>) => {
    const nextFilters = { ...filters, ...changes };
    setFilters(nextFilters);
    setPage(1);
    setParamsQuietly({
      status:
        nextFilters.status === FilterOptionEnum.ALL ? null : nextFilters.status,
      page: null,
    });
  };

  const changePage = (nextPage: number) => {
    setPage(nextPage);
    setParamsQuietly({ page: nextPage > 1 ? nextPage : null });
  };

  const jobs = data?.jobs ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.ceil(total / EMPLOYER_JOBS_PAGE_LIMIT);
  const firstShown = (page - 1) * EMPLOYER_JOBS_PAGE_LIMIT + 1;
  const lastShown = firstShown + jobs.length - 1;
  const activeFilterCount = status ? 1 : 0;
  const hasFilters = Boolean(search) || activeFilterCount > 0;

  const errorMessage = isError
    ? "Jobs couldn't be loaded. Refresh the page to try again."
    : undefined;
  const emptyMessage = hasFilters
    ? "No jobs match your search or filters."
    : "You haven't posted any jobs yet.";

  return (
    <div className="flex flex-col gap-5 p-4 md:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <div role="search" className="w-full sm:w-64">
          <SearchInput
            type="text"
            enterKeyHint="search"
            value={query}
            onChange={(event) => changeQuery(event.target.value)}
            isNotEmpty={query.length > 0}
            onClear={() => changeQuery("")}
            placeholder="Search jobs..."
            aria-label="Search jobs by title"
          />
        </div>
        <JobsFilterDrawer
          filters={filters}
          activeFilterCount={activeFilterCount}
          onChange={changeFilters}
          onClear={() => changeFilters(DEFAULT_EMPLOYER_JOB_FILTERS)}
        />
        <div className="flex items-center gap-2 sm:ml-auto">
          <span className="text-body-sm text-muted-foreground">Sort by:</span>
          <CommonSelect
            options={EMPLOYER_JOB_SORT_OPTIONS}
            value={sortBy}
            onValueChange={(value) => {
              const option = EMPLOYER_JOB_SORT_OPTIONS.find(
                (sortOption) => sortOption.value === value,
              );
              if (!option) return;
              setSortBy(option.value);
              setPage(1);
              setParamsQuietly({
                sortBy:
                  option.value === JobPerformanceSortByEnum.MOST_RECENT
                    ? null
                    : option.value,
                page: null,
              });
            }}
            aria-label="Sort jobs"
            className="w-44 bg-card"
          />
        </div>
      </div>

      <Card as="section" padded="none" raised className="overflow-hidden">
        <CardContent>
          <EmployerJobsTable
            jobs={jobs}
            getActions={getActions}
            isLoading={isPending}
            errorMessage={errorMessage}
            emptyMessage={emptyMessage}
          />
        </CardContent>
      </Card>

      {total > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-body-sm text-muted-foreground">
            Showing {firstShown}–{lastShown} of {total} jobs
          </p>
          {totalPages > 1 && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={changePage}
            />
          )}
        </div>
      )}

      <ConfirmModal {...confirmModalProps} />
    </div>
  );
}
