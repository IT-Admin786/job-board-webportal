"use client";

import { ArrowLeft, Check, ChevronDown, ExternalLink } from "lucide-react";
import Link from "next/link";

import { ActionMenu, ConfirmModal } from "@/components/common";
import { JobStatusBadge } from "@/components/employer";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Skeleton,
} from "@/components/ui";

import { PATHS } from "@/lib/constants";
import { ApiEmployerJobDetail, ApiJobPerformance } from "@/lib/schemas";
import { getEmployerJobDetailLink, pluralize } from "@/lib/utils";
import { useEmployerJobActions } from "@/hooks";

interface ReviewJobContextProps {
  jobId: string;
  jobTitle: string;
  job?: ApiEmployerJobDetail;
  jobs: ApiJobPerformance[];
  isJobsError: boolean;
  isJobsRetrying: boolean;
  onRetryJobs: () => void;
  /** Switching jobs while a decision saves would race it. */
  isSwitchDisabled: boolean;
  applicantCount?: number;
  isLoading: boolean;
  onJobChange: (jobId: string) => void;
}

export function ReviewJobContext({
  jobId,
  jobTitle,
  job,
  jobs,
  isJobsError,
  isJobsRetrying,
  onRetryJobs,
  isSwitchDisabled,
  applicantCount,
  isLoading,
  onJobChange,
}: ReviewJobContextProps) {
  const { getActions, confirmModalProps } = useEmployerJobActions({
    showNavigationActions: false,
  });
  const jobActions = job ? getActions(job) : [];
  const location = [job?.address?.city, job?.address?.stateCode]
    .filter(Boolean)
    .join(", ");
  const details = [
    location,
    applicantCount === undefined
      ? null
      : pluralize({
          length: applicantCount,
          singular: "applicant",
          plural: "applicants",
          empty: "No applicants",
          showCount: true,
        }),
  ].filter(Boolean);

  return (
    <section
      aria-label="Job context"
      className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
    >
      <div className="flex min-w-0 flex-col gap-1">
        <Link
          href={PATHS.EMPLOYER.APPLICATIONS}
          className="inline-flex w-fit items-center gap-1 text-body-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Applications
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-heading-lg font-bold text-foreground">
            {jobTitle}
          </h1>
          {job && <JobStatusBadge status={job.status} />}
        </div>
        {details.length > 0 ? (
          <p className="text-body-sm text-muted-foreground">
            {details.join(" · ")}
          </p>
        ) : (
          isLoading && <Skeleton className="h-4 w-48" />
        )}
      </div>

      <div className="flex gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="bg-card"
              trailingIcon={<ChevronDown className="size-4" />}
              disabled={isSwitchDisabled || (!isJobsError && jobs.length === 0)}
            >
              Switch job
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="max-h-80 w-72">
            <DropdownMenuLabel>Your jobs</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {isJobsError && (
              <DropdownMenuItem
                disabled={isJobsRetrying}
                onSelect={(event) => {
                  event.preventDefault();
                  onRetryJobs();
                }}
                className="cursor-pointer text-destructive"
              >
                Your jobs couldn&apos;t be loaded. Try again
              </DropdownMenuItem>
            )}
            {jobs.map((item) => (
              <DropdownMenuItem
                key={item.jobId}
                disabled={item.totalApplicants === 0}
                onSelect={() => onJobChange(item.jobId)}
                className="cursor-pointer"
              >
                <span className="flex-1 truncate">{item.title}</span>
                <span className="text-caption text-muted-foreground">
                  {item.totalApplicants}
                </span>
                {item.jobId === jobId && (
                  <>
                    <Check className="size-4" aria-hidden="true" />
                    <span className="sr-only">(current job)</span>
                  </>
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <Button
          variant="ghost"
          size="sm"
          className="bg-card"
          href={getEmployerJobDetailLink(jobId)}
          leadingIcon={<ExternalLink className="size-4" />}
        >
          View Job
        </Button>
        {jobActions.length > 0 && (
          <ActionMenu
            options={jobActions}
            ariaLabel={`More actions for ${jobTitle}`}
          />
        )}
      </div>
      <ConfirmModal {...confirmModalProps} />
    </section>
  );
}
