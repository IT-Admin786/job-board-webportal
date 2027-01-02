import { APPLICATION_STATUS_LABELS } from "@/lib/constants";
import { ApiApplicantDetails } from "@/lib/schemas";
import { JobApplicationStatusEnum } from "@/lib/types";
import { CandidateRecord } from "./candidate-record";
import { CandidateRecordHeader } from "./candidate-record-header";
import { ReviewDispositionBar } from "./review-disposition-bar";

interface ReviewCandidatePanelProps {
  application: ApiApplicantDetails;
  applicantName: string;
  stage: JobApplicationStatusEnum;
  hasNext: boolean;
  pendingStatus?: JobApplicationStatusEnum;
  isAutoAdvance: boolean;
  isAutoAdvanceDisabled: boolean;
  onAutoAdvanceChange: (value: boolean) => void;
  onAction: (status: JobApplicationStatusEnum) => void;
}

const scrollToSection = (headingId: string) =>
  document
    .getElementById(headingId)
    ?.scrollIntoView({ behavior: "smooth", block: "center" });

export function ReviewCandidatePanel({
  application,
  applicantName,
  stage,
  hasNext,
  pendingStatus,
  isAutoAdvance,
  isAutoAdvanceDisabled,
  onAutoAdvanceChange,
  onAction,
}: ReviewCandidatePanelProps) {
  const { status } = application;

  return (
    <div
      aria-label={`Candidate record: ${applicantName}`}
      className="flex flex-col gap-5 md:gap-6"
    >
      {status != null && status !== stage && (
        <p
          role="status"
          className="rounded-lg border border-border bg-muted p-3 text-body-sm text-foreground"
        >
          {applicantName} is now in {APPLICATION_STATUS_LABELS[status]}.
          {hasNext &&
            ` Use Next to keep reviewing ${APPLICATION_STATUS_LABELS[stage]}.`}
        </p>
      )}
      <CandidateRecordHeader
        application={application}
        pendingStatus={pendingStatus}
        onAction={onAction}
        onAddNote={() => scrollToSection("team-notes-heading")}
        onViewActivity={() => scrollToSection("activity-history-heading")}
      />
      <CandidateRecord application={application} />
      {status != null && status !== JobApplicationStatusEnum.HIRED && (
        <ReviewDispositionBar
          applicantName={applicantName}
          status={status}
          pendingStatus={pendingStatus}
          isAutoAdvance={isAutoAdvance}
          isAutoAdvanceDisabled={isAutoAdvanceDisabled}
          onAutoAdvanceChange={onAutoAdvanceChange}
          onAction={onAction}
        />
      )}
    </div>
  );
}
