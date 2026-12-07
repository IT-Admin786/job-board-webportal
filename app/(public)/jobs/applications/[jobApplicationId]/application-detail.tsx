"use client";

import { CandidateApplicationTimeline } from "@/components/candidate";
import { Breadcrumb } from "@/components/common";
import { Button, Card } from "@/components/ui";

import { PATHS } from "@/lib/constants";
import type { BreadcrumbItem } from "@/lib/types";
import { getCandidateApplicationTimeline } from "@/lib/utils";
import { useCandidateApplicationDetails } from "@/hooks";
import { ApplicationDates } from "./application-dates";
import { ApplicationDetailHeader } from "./application-detail-header";
import { ApplicationDetailSkeleton } from "./application-detail-skeleton";
import { ApplicationSimilarJobs } from "./application-similar-jobs";
import { ApplicationSubmittedInformation } from "./application-submitted-information";

interface ApplicationDetailProps {
  jobApplicationId: string;
}

export function ApplicationDetail({
  jobApplicationId,
}: ApplicationDetailProps) {
  const { application, isLoading, isError, similarJobs, isSimilarJobsLoading } =
    useCandidateApplicationDetails(jobApplicationId);

  const breadcrumbLabel = application
    ? [application.job.title, application.job.school?.name]
        .filter(Boolean)
        .join(" at ")
    : undefined;

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Applications", href: PATHS.CANDIDATE.APPLICATIONS },
    ...(breadcrumbLabel ? [{ label: breadcrumbLabel }] : []),
  ];

  return (
    <main className="flex flex-col bg-muted">
      <div className="mx-auto flex w-full max-w-app flex-col gap-6 px-6 py-6 md:pb-12">
        <Breadcrumb items={breadcrumbItems} />

        {isLoading && <ApplicationDetailSkeleton />}

        {!isLoading && (isError || !application) && (
          <Card
            as="div"
            padded="md"
            role="alert"
            align="center"
            className="gap-3 py-10"
          >
            <p className="text-body-md font-semibold text-foreground">
              This application couldn&apos;t be loaded.
            </p>
            <p className="text-body-sm text-muted-foreground">
              It may not exist, or it may belong to another account.
            </p>
            <Button href={PATHS.CANDIDATE.APPLICATIONS} size="sm">
              Back to Applications
            </Button>
          </Card>
        )}

        {application && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
            <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
              <ApplicationDetailHeader application={application} />

              <Card
                as="section"
                padded="md"
                aria-labelledby="timeline-heading"
                className="flex flex-col gap-6"
              >
                <h2
                  id="timeline-heading"
                  className="text-heading-sm font-semibold text-foreground"
                >
                  Application Timeline
                </h2>
                <CandidateApplicationTimeline
                  steps={getCandidateApplicationTimeline(application)}
                />
              </Card>

              <ApplicationSubmittedInformation application={application} />
            </div>

            <aside className="flex flex-col gap-6">
              <ApplicationDates application={application} />
              <ApplicationSimilarJobs
                jobs={similarJobs}
                isLoading={isSimilarJobsLoading}
              />
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
