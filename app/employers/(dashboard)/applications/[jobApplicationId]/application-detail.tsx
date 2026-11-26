"use client";

import { useQuery } from "@tanstack/react-query";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { toast } from "sonner";

import { ScreeningQuestionsCard } from "@/components/employer";
import { Skeleton } from "@/components/ui";
import { ApplicationActivityHistory } from "@/app/employers/(dashboard)/applications/[jobApplicationId]/application-activity-history";
import { ApplicationTeamNotes } from "@/app/employers/(dashboard)/applications/[jobApplicationId]/application-team-notes";

import {
  getEmployerApplicantDetails,
  getEmployerApplicantScreeningAnswers,
} from "@/lib/api";
import { PATHS } from "@/lib/constants";
import { getFullName, getScreeningMatchCriteria } from "@/lib/utils";
import { ApplicationActions } from "./application-actions";
import { ApplicationDocuments } from "./application-documents";
import { ApplicationHeader } from "./application-header";
import { ApplicationInfo } from "./application-info";
import { MatchScore } from "./match-score";

interface ApplicationDetailProps {
  jobApplicationId: string;
}

export function ApplicationDetail({
  jobApplicationId,
}: ApplicationDetailProps) {
  const { data: applicationResponse, isPending } = useQuery({
    queryKey: ["employer-applicant-details", jobApplicationId],
    queryFn: () => getEmployerApplicantDetails(jobApplicationId),
  });

  const { data: screeningResponse, isPending: isScreeningAnswersPending } =
    useQuery({
      queryKey: ["employer-applicant-screening-answers", jobApplicationId],
      queryFn: () => getEmployerApplicantScreeningAnswers(jobApplicationId),
    });

  const application = applicationResponse?.data;
  const isError = applicationResponse?.success === false;
  const screeningAnswers = screeningResponse?.data;
  const isScreeningAnswersError = screeningResponse?.success === false;

  useEffect(() => {
    if (isScreeningAnswersError) {
      toast.error(
        "Screening questions couldn't be loaded. Refresh the page to try again.",
      );
    }
    if (isError) {
      toast.error(
        "This application couldn't be loaded. Refresh the page to try again.",
      );
    }
  }, [isScreeningAnswersError, isError]);

  const fullName = application
    ? getFullName(application.firstName ?? "", application.lastName)
    : "";

  return (
    <div className="flex flex-col gap-5 p-4 md:p-8">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-body-sm text-muted-foreground">
          <li>
            <Link
              href={PATHS.EMPLOYER.APPLICATIONS}
              className="text-primary hover:underline"
            >
              Applications
            </Link>
          </li>
          {application && (
            <>
              <li aria-hidden="true">
                <ChevronRight className="size-4" />
              </li>
              <li className="text-primary">{application.job.title}</li>
              <li aria-hidden="true">
                <ChevronRight className="size-4" />
              </li>
              <li aria-current="page" className="text-foreground">
                {fullName}
              </li>
            </>
          )}
        </ol>
      </nav>

      {isPending && (
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="flex flex-col gap-5 lg:col-span-2">
            <Skeleton className="h-40 w-full rounded-xl" />
            <Skeleton className="h-32 w-full rounded-xl" />
            <Skeleton className="h-56 w-full rounded-xl" />
          </div>
          <Skeleton className="h-72 w-full rounded-xl" />
        </div>
      )}

      {application && (
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="flex flex-col gap-5 lg:col-span-2">
            <ApplicationHeader application={application} />
            <ApplicationDocuments
              resume={application.resume}
              coverLetter={application.coverLetter}
            />
            <ApplicationInfo application={application} />

            {isScreeningAnswersPending && (
              <Skeleton className="h-48 w-full rounded-xl" />
            )}
            {screeningAnswers && (
              <ScreeningQuestionsCard questions={screeningAnswers.questions} />
            )}
            <ApplicationTeamNotes jobApplicationId={jobApplicationId} />
            <ApplicationActivityHistory jobApplicationId={jobApplicationId} />
          </div>

          <aside className="flex flex-col gap-5">
            <ApplicationActions application={application} />
            {screeningAnswers?.matchScore.percentage != null && (
              <MatchScore
                percent={screeningAnswers.matchScore.percentage}
                criteria={getScreeningMatchCriteria(screeningAnswers.questions)}
              />
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
