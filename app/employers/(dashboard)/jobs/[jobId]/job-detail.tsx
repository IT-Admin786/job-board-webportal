"use client";

import { useQuery } from "@tanstack/react-query";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { ConfirmModal } from "@/components/common";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Skeleton,
} from "@/components/ui";

import { getEmployerJob } from "@/lib/api";
import { PATHS } from "@/lib/constants";
import { renderHtml } from "@/lib/utils";
import { useEmployerJobActions } from "@/hooks";
import { JobDetailHeader } from "./job-detail-header";
import { JobDetailRecentApplications } from "./job-detail-recent-applications";
import { JobDetailScreeningQuestions } from "./job-detail-screening-questions";
import { JobDetailSummary } from "./job-detail-summary";

interface JobDetailProps {
  jobId: string;
}

export function JobDetail({ jobId }: JobDetailProps) {
  const { getActions, confirmModalProps } = useEmployerJobActions({
    showNavigationActions: false,
  });

  const {
    data: jobDetail,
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

  const job = jobDetail?.job;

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
              {job.description ? (
                <Card
                  as="section"
                  padded="md"
                  raised
                  aria-labelledby="job-description-heading"
                >
                  <CardHeader className="mb-3">
                    <CardTitle id="job-description-heading" as="h2" size="md">
                      About the Role
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="rich-text max-h-96 overflow-y-auto pr-2 text-muted-foreground">
                    {renderHtml(job.description)}
                  </CardContent>
                </Card>
              ) : (
                <Card raised className="text-body-md text-muted-foreground">
                  This job doesn&apos;t have a description yet.
                </Card>
              )}

              <JobDetailRecentApplications
                job={job}
                applications={jobDetail?.recentApplications ?? []}
              />
            </div>

            <aside aria-label="Job summary" className="flex flex-col gap-5">
              <JobDetailSummary job={job} />
              <JobDetailScreeningQuestions
                questions={job.screeningQuestions ?? []}
              />
            </aside>
          </div>
        </>
      )}

      <ConfirmModal {...confirmModalProps} />
    </div>
  );
}
