"use client";

import { BriefcaseBusiness } from "lucide-react";
import { useMemo } from "react";

import { CommonSelect } from "@/components/common";
import { JobCard, JobListSkeleton, Pagination } from "@/components/jobs";
import { Card, Skeleton } from "@/components/ui";

import { DEFAULT_API_ERROR_MESSAGE, DEFAULT_PAGE_LIMIT } from "@/lib/constants";
import { jobSortByEnumSchema } from "@/lib/schemas/jobs/job-search";
import { JobSortByEnum, type SelectOption } from "@/lib/types";
import { useJobSearchContext } from "./job-search-provider";

const SORT_OPTIONS: SelectOption[] = [
  { value: JobSortByEnum.MOST_RELEVANT, label: "Sort: Most Relevant" },
  { value: JobSortByEnum.MOST_RECENT, label: "Sort: Most Recent" },
  {
    value: JobSortByEnum.HIGH_TO_LOW_SALARY,
    label: "Sort: High to Low Salary",
  },
];

export function JobList() {
  const { queryParams, data, isFetching, error, setJobSearchParams } =
    useJobSearchContext();

  const { limit, page } = useMemo(() => queryParams, [queryParams]);

  const { totalCount, jobs, totalPages } = useMemo(() => {
    const { total: totalCount, data: jobs } = data || {};
    const pages = totalCount
      ? totalCount / (limit ?? DEFAULT_PAGE_LIMIT) + 1
      : 1;

    return {
      totalCount,
      jobs,
      totalPages: pages,
    };
  }, [data, limit]);

  const isEmpty = jobs?.length === 0;
  const isEmptyErrorOrLoading = Boolean(error) || isFetching || isEmpty;

  return (
    <Card
      as="section"
      edge="flush"
      tone="transparent"
      aria-label="Search results"
      padded="none"
      className="flex-1"
    >
      <div className="flex items-center justify-between gap-3">
        {isFetching ? (
          <Skeleton className="h-6 w-28" />
        ) : (
          !isEmpty && (
            <p className="text-heading-sm font-semibold text-foreground whitespace-nowrap">
              {totalCount} jobs found
            </p>
          )
        )}

        <div className="flex-1 flex justify-end">
          {isFetching ? (
            <Skeleton className="min-h-control-md w-48 rounded-md" />
          ) : (
            <CommonSelect
              options={SORT_OPTIONS}
              defaultValue={
                queryParams.sortBy ?? String(SORT_OPTIONS[0]?.value)
              }
              onValueChange={(value) => {
                const { data } = jobSortByEnumSchema.safeParse(value);
                if (data) {
                  setJobSearchParams({ sortBy: data });
                }
              }}
            />
          )}
        </div>
      </div>
      {isEmptyErrorOrLoading ? (
        (isEmpty && <JobListEmptyState />) ||
        (isFetching && <JobListSkeleton />) ||
        DEFAULT_API_ERROR_MESSAGE
      ) : (
        <>
          <ul className="flex flex-col gap-3 my-5" role="list">
            {jobs?.map((job) => (
              <li key={job.jobId}>
                <JobCard job={job} />
              </li>
            ))}
          </ul>

          <Pagination
            currentPage={page ?? 1}
            totalPages={totalPages}
            onPageChange={(newPage) => {
              if (newPage === page || (!page && newPage === 1)) return;
              setJobSearchParams({ page: newPage });
            }}
          />
        </>
      )}
    </Card>
  );
}

function JobListEmptyState() {
  return (
    <div className="flex items-center justify-center gap-2 flex-col text-muted-foreground py-16">
      <BriefcaseBusiness className="size-42 text-gray-200" />{" "}
      <h2 className="text-heading-sm">No Jobs Found</h2>
    </div>
  );
}
