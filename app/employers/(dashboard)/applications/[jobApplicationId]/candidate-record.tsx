"use client";

import { useQuery } from "@tanstack/react-query";

import { getEmployerApplicantDocuments } from "@/lib/api";
import { APPLICANT_REVIEW_LIST_LIMIT } from "@/lib/constants";
import { ApiApplicantDetails } from "@/lib/schemas";
import { hasText } from "@/lib/utils";
import { ApplicationActivityHistory } from "./application-activity-history";
import { ApplicationTeamNotes } from "./application-team-notes";
import { CandidateCertifications } from "./candidate-certifications";
import { CandidateEducation } from "./candidate-education";
import { CandidateProfessionalSummary } from "./candidate-professional-summary";
import { CandidateResume } from "./candidate-resume";
import { CandidateScreeningAnswers } from "./candidate-screening-answers";
import { CandidateWorkExperience } from "./candidate-work-experience";

interface CandidateRecordProps {
  application: ApiApplicantDetails;
}

export function CandidateRecord({ application }: CandidateRecordProps) {
  const { jobApplicationId } = application;
  const { jobId } = application.job;

  /** The documents endpoint can't filter by applicant, so it's narrowed by email or name. */
  const documentsSearch = [
    application.email,
    application.firstName,
    application.lastName,
  ].find(hasText);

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
        if (!response.success || isFound === true || page >= pageCount) {
          return response;
        }
      }
    },
  });

  const certifications = documentsResponse?.data?.find(
    (applicant) => applicant.jobApplicationId === jobApplicationId,
  )?.certifications;
  const isDocumentsError =
    isDocumentsRequestError || documentsResponse?.success === false;

  return (
    <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
      <aside className="flex min-w-0 flex-col gap-5 lg:order-2 lg:gap-6 lg:self-start">
        <CandidateScreeningAnswers jobApplicationId={jobApplicationId} />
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
          isUnavailable={certifications === undefined}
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
