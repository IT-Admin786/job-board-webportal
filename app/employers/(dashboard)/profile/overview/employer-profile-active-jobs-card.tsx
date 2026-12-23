import { Briefcase, Plus } from "lucide-react";
import Link from "next/link";

import { ProfileSectionCard } from "@/components/profile";
import { Button } from "@/components/ui";

import { EMPLOYER_PROFILE_ACTIVE_JOBS_LIMIT, PATHS } from "@/lib/constants";
import type { ApiEmployerRecruitingOverview } from "@/lib/schemas";
import {
  getApiMessage,
  getEmployerActiveJobSummary,
  getEmployerJobDetailLink,
  pluralize,
} from "@/lib/utils";
import { EmployerProfileLoadError } from "./employer-profile-load-error";

interface EmployerProfileActiveJobsCardProps {
  response: ApiResponse<ApiEmployerRecruitingOverview>;
}

export function EmployerProfileActiveJobsCard({
  response,
}: EmployerProfileActiveJobsCardProps) {
  const jobs = response.data?.recentActiveJobs ?? [];
  const visibleJobs = jobs.slice(0, EMPLOYER_PROFILE_ACTIVE_JOBS_LIMIT);

  const renderContent = () => {
    if (!response.success || response.data === undefined) {
      return (
        <EmployerProfileLoadError
          title="Your active jobs couldn't be loaded."
          message={getApiMessage(response)}
        />
      );
    }

    if (jobs.length === 0) {
      return (
        <p className="text-body-sm text-muted-foreground">
          You have no active job postings.
        </p>
      );
    }

    return (
      <>
        <ul className="flex flex-col divide-y divide-border-subtle">
          {visibleJobs.map((job) => (
            <li key={job.jobId}>
              <Link
                href={getEmployerJobDetailLink(job.jobId)}
                className="group flex items-center gap-3 py-3"
              >
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary"
                >
                  <Briefcase className="size-5" />
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="truncate text-body-md font-medium text-foreground group-hover:underline">
                    {job.title}
                  </span>
                  <span className="text-caption text-muted-foreground">
                    {[
                      ...getEmployerActiveJobSummary(job),
                      pluralize({
                        length: job.totalApplicants,
                        singular: "Applicant",
                        plural: "Applicants",
                        empty: "No applicants",
                        showCount: true,
                      }),
                    ].join(" • ")}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {jobs.length > visibleJobs.length && (
          <Button
            href={PATHS.EMPLOYER.JOBS}
            variant="link"
            className="self-start px-0 text-body-md font-semibold"
          >
            View all jobs
          </Button>
        )}
      </>
    );
  };

  return (
    <ProfileSectionCard
      title="My Active Job Postings"
      action={
        <Button
          href={PATHS.EMPLOYER.POST_JOB}
          size="sm"
          leadingIcon={<Plus className="size-4" aria-hidden="true" />}
        >
          Post a Job
        </Button>
      }
    >
      {renderContent()}
    </ProfileSectionCard>
  );
}
