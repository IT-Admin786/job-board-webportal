"use client";

import { useQuery } from "@tanstack/react-query";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { ConfirmModal } from "@/components/common";
import { Card, Skeleton } from "@/components/ui";

import { getEmployerJob } from "@/lib/api";
import { JOB_CONTENT_SECTIONS, PATHS } from "@/lib/constants";
import { renderHtml } from "@/lib/utils";
import { useEmployerJobActions } from "@/hooks";
import { JobDetailHeader } from "./job-detail-header";
import { JobDetailSummary } from "./job-detail-summary";

interface JobDetailProps {
  jobId: string;
}

export function JobDetail({ jobId }: JobDetailProps) {
  const { getActions, confirmModalProps } = useEmployerJobActions({
    showNavigationActions: false,
  });

  const {
    data: job,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["employer-job", jobId],
    queryFn: async () => {
      const response = await getEmployerJob(jobId);

      if (!response.success || !response.data) {
        throw new Error(String(response.message));
      }

      return response.data;
    },
  });

  const sections = job
    ? JOB_CONTENT_SECTIONS.filter(({ key }) => job[key])
    : [];

  return (
    <div className="flex flex-col gap-5 p-4 md:p-8">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-body-sm text-muted-foreground">
          <li>
            <Link
              href={PATHS.EMPLOYER.JOBS}
              className="text-primary hover:underline"
            >
              Jobs
            </Link>
          </li>
          {job && (
            <>
              <li aria-hidden="true">
                <ChevronRight className="size-4" />
              </li>
              <li aria-current="page" className="text-foreground">
                {job.title}
              </li>
            </>
          )}
        </ol>
      </nav>

      {isPending && (
        <div className="flex flex-col gap-5">
          <Skeleton className="h-28 w-full rounded-xl" />
          <div className="grid gap-5 lg:grid-cols-3">
            <Skeleton className="h-72 w-full rounded-xl lg:col-span-2" />
            <Skeleton className="h-72 w-full rounded-xl" />
          </div>
        </div>
      )}

      {isError && (
        <Card
          role="alert"
          raised
          className="text-center text-body-md text-muted-foreground"
        >
          This job couldn&apos;t be loaded. It may have been removed, or you may
          not have access to it.
        </Card>
      )}

      {job && (
        <>
          <JobDetailHeader job={job} actions={getActions(job)} />

          <div className="grid gap-5 lg:grid-cols-3 lg:items-start">
            <div className="flex flex-col gap-5 lg:col-span-2">
              {sections.length > 0 ? (
                sections.map(({ key, title }) => (
                  <Card key={key} as="section" raised>
                    <h2 className="text-heading-sm font-semibold text-foreground">
                      {title}
                    </h2>
                    <div className="rich-text mt-3 text-body-md text-muted-foreground">
                      {renderHtml(job[key])}
                    </div>
                  </Card>
                ))
              ) : (
                <Card raised className="text-body-md text-muted-foreground">
                  This job doesn&apos;t have a description yet.
                </Card>
              )}
            </div>

            <aside aria-label="Job summary">
              <JobDetailSummary job={job} />
            </aside>
          </div>
        </>
      )}

      <ConfirmModal {...confirmModalProps} />
    </div>
  );
}
