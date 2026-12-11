"use client";

import { ArrowRight, BriefcaseBusiness } from "lucide-react";
import { useRef, useState } from "react";

import { JobCard, Pagination } from "@/components/jobs";
import { Button, Card } from "@/components/ui";

import { PATHS, SCHOOL_JOBS_PAGE_LIMIT } from "@/lib/constants";
import type { ApiJob, ApiSchoolDetail } from "@/lib/schemas";
import { cn, pluralize } from "@/lib/utils";
import { useSchoolJobs } from "@/hooks";
import { SchoolOpenJobsSkeleton } from "./school-open-jobs-skeleton";

interface SchoolOpenJobsProps {
  school: ApiSchoolDetail;
  initialPage: ApiPaginationResponse<ApiJob[]>;
}

export function SchoolOpenJobs({ school, initialPage }: SchoolOpenJobsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [page, setPage] = useState(1);
  const { jobs, total, isLoading, isChangingPage, isError } = useSchoolJobs({
    schoolId: school.schoolId,
    page,
    initialPage,
  });
  const totalPages = Math.ceil(total / SCHOOL_JOBS_PAGE_LIMIT);
  const lastPage = Math.max(totalPages, 1);

  // Jobs closed while the reader was on a later page: move back to the new last page.
  if (page > lastPage && !isLoading && !isChangingPage && !isError) {
    setPage(lastPage);
  }

  const changePage = (nextPage: number) => {
    setPage(nextPage);
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="school-open-jobs-heading"
      className="flex scroll-mt-header flex-col gap-4"
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="flex flex-col gap-1">
          <h2
            id="school-open-jobs-heading"
            className="text-heading-sm font-semibold text-foreground"
          >
            Open Roles at {school.name}
          </h2>
          <p className="text-body-md text-muted-foreground">
            {total > 0
              ? `${pluralize({
                  length: total,
                  singular: "position",
                  plural: "positions",
                  empty: "No positions",
                  showCount: true,
                })} accepting applications`
              : "No positions are open right now"}
          </p>
        </div>
        {total > 0 && (
          <Button
            href={PATHS.JOBS.LIST}
            variant="link"
            trailingIcon={<ArrowRight size={16} aria-hidden="true" />}
          >
            Browse all jobs
          </Button>
        )}
      </div>

      {isError ? (
        <Card align="center" className="gap-2">
          <p className="text-body-md font-medium text-foreground">
            We couldn&apos;t load the open roles.
          </p>
          <p className="text-body-sm text-muted-foreground">
            Refresh the page or try again in a moment.
          </p>
        </Card>
      ) : isLoading ||
        (jobs.length === 0 && (isChangingPage || page > lastPage)) ? (
        <SchoolOpenJobsSkeleton />
      ) : total === 0 ? (
        <Card align="center" className="gap-3 py-10">
          <span className="flex size-12 items-center justify-center rounded-full bg-primary-subtle text-primary">
            <BriefcaseBusiness size={24} aria-hidden="true" />
          </span>
          <p className="text-heading-sm font-semibold text-foreground">
            No open roles right now
          </p>
          <p className="max-w-md text-body-md text-muted-foreground">
            {`${school.name} isn't hiring at the moment. New openings show up here as soon as they're posted.`}
          </p>
          <Button
            href={PATHS.JOBS.LIST}
            variant="secondary"
            trailingIcon={<ArrowRight size={16} aria-hidden="true" />}
          >
            Browse all jobs
          </Button>
        </Card>
      ) : (
        <ul
          className={cn(
            "grid grid-cols-1 gap-4 transition-opacity sm:grid-cols-2",
            isChangingPage && "opacity-60",
          )}
          aria-busy={isChangingPage}
          role="list"
        >
          {jobs.map((job) => (
            <li key={job.jobId}>
              <JobCard job={job} />
            </li>
          ))}
        </ul>
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={Math.min(page, lastPage)}
          totalPages={totalPages}
          onPageChange={changePage}
        />
      )}
    </section>
  );
}
