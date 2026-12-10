"use client";

import { useQuery } from "@tanstack/react-query";

import { Button, Skeleton } from "@/components/ui";

import {
  getEmployerApplicantDocuments,
  getEmployerApplicantScreeningAnswers,
} from "@/lib/api";
import { APPLICANT_REVIEW_LIST_LIMIT } from "@/lib/constants";
import { ApiApplicantDetails } from "@/lib/schemas";
import { ApplicationActivityHistory } from "./application-activity-history";
import { ApplicationTeamNotes } from "./application-team-notes";
import { CandidateCertifications } from "./candidate-certifications";
import { CandidateEducation } from "./candidate-education";
import { CandidateProfessionalSummary } from "./candidate-professional-summary";
import { CandidateResume } from "./candidate-resume";
import { CandidateSkills } from "./candidate-skills";
import { CandidateWorkExperience } from "./candidate-work-experience";
import { ScreeningAnswersCard } from "./screening-answers-card";

interface CandidateRecordProps {
  application: ApiApplicantDetails;
}

export function CandidateRecord({ application }: CandidateRecordProps) {
  const { jobApplicationId } = application;
  const { jobId } = application.job;

  const {
    data: screeningResponse,
    isPending: isScreeningPending,
    isFetching: isScreeningFetching,
    refetch: refetchScreening,
  } = useQuery({
    queryKey: ["employer-applicant-screening-answers", jobApplicationId],
    queryFn: () => getEmployerApplicantScreeningAnswers(jobApplicationId),
  });

  /** The documents endpoint can't filter by applicant, so it's narrowed by email or name. */
  const documentsSearch =
    application.email ||
    application.firstName ||
    application.lastName ||
    undefined;

  const {
    data: documentsResponse,
    isPending: isDocumentsPending,
    isError: isDocumentsRequestError,
    isFetching: isDocumentsFetching,
    refetch: refetchDocuments,
  } = useQuery({
    queryKey: ["employer-applicant-documents", jobApplicationId],
    queryFn: async () => {
      for (let page = 1; ; page += 1) {
        const response = await getEmployerApplicantDocuments({
          jobId,
          search: documentsSearch,
          page: String(page),
          limit: String(APPLICANT_REVIEW_LIST_LIMIT),
        });
        const isFound = response.data?.some(
          (applicant) => applicant.jobApplicationId === jobApplicationId,
        );
        const pageCount = Math.ceil(
          (response.total ?? 0) / APPLICANT_REVIEW_LIST_LIMIT,
        );
        if (!response.success || isFound || page >= pageCount) {
          return response;
        }
      }
    },
  });

  const screeningAnswers = screeningResponse?.data;
  const isScreeningError = screeningResponse?.success === false;
  const certifications = documentsResponse?.data?.find(
    (applicant) => applicant.jobApplicationId === jobApplicationId,
  )?.certifications;
  const isDocumentsError =
    isDocumentsRequestError || documentsResponse?.success === false;

  return (
    <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
      <aside className="flex min-w-0 flex-col gap-5 lg:order-2 lg:gap-6 lg:self-start">
        {isScreeningPending && <Skeleton className="h-48 w-full rounded-xl" />}
        {isScreeningError && (
          <div
            role="alert"
            className="flex flex-col items-start gap-2 rounded-xl border border-border bg-card p-5"
          >
            <p className="text-body-sm text-destructive">
              Screening questions couldn&apos;t be loaded.
            </p>
            <Button
              size="sm"
              variant="ghost"
              loading={isScreeningFetching}
              onClick={() => void refetchScreening()}
            >
              Try again
            </Button>
          </div>
        )}
        {screeningAnswers && (
          <ScreeningAnswersCard screeningAnswers={screeningAnswers} />
        )}
        <CandidateSkills />
        <ApplicationActivityHistory jobApplicationId={jobApplicationId} />
      </aside>

      <div className="flex min-w-0 flex-col gap-5 lg:order-1 lg:col-span-2 lg:gap-6">
        <CandidateProfessionalSummary application={application} />
        <CandidateWorkExperience
          employmentHistories={application.contact?.employmentHistories ?? []}
        />
        <CandidateEducation
          educations={application.contact?.educations ?? []}
        />
        <CandidateCertifications
          certifications={certifications ?? []}
          isLoading={isDocumentsPending}
          isError={isDocumentsError}
          isRetrying={isDocumentsError && isDocumentsFetching}
          onRetry={() => void refetchDocuments()}
          isUnavailable={!certifications}
        />
        <CandidateResume
          resume={application.resume}
          coverLetter={application.coverLetter}
        />
        <ApplicationTeamNotes jobApplicationId={jobApplicationId} />
      </div>
    </div>
  );
}
