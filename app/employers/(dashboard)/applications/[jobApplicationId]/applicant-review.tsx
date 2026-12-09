"use client";

import { FileX, SearchX, Users, UserX } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui";

import {
  APPLICANT_REVIEW_MOBILE_LIST_COUNT,
  APPLICANT_REVIEW_PARAMS,
  APPLICATION_STATUS_LABELS,
  DEFAULT_API_ERROR_MESSAGE,
  PATHS,
  STATUS_CHANGE_IN_PROGRESS_MESSAGE,
} from "@/lib/constants";
import {
  JobApplicationStatusEnum,
  RejectionDetails,
  StatusChangeResult,
} from "@/lib/types";
import {
  getApplicantName,
  getEmployerJobDetailLink,
  pluralize,
} from "@/lib/utils";
import { useApplicantReview } from "@/hooks";
import { CandidateRecord } from "./candidate-record";
import { CandidateRecordHeader } from "./candidate-record-header";
import { RejectApplicantDialog } from "./reject-applicant-dialog";
import { ReviewDispositionBar } from "./review-disposition-bar";
import { ReviewEmptyState } from "./review-empty-state";
import { ReviewJobContext } from "./review-job-context";
import { ReviewListDrawer } from "./review-list-drawer";
import { ReviewListItem } from "./review-list-item";
import { ReviewLoadingState } from "./review-loading-state";
import { ReviewNavigator } from "./review-navigator";
import { ReviewStageTabs } from "./review-stage-tabs";
import { ReviewToolbar } from "./review-toolbar";

interface ApplicantReviewProps {
  jobApplicationId: string;
}

const scrollToSection = (headingId: string) =>
  document
    .getElementById(headingId)
    ?.scrollIntoView({ behavior: "smooth", block: "center" });

export function ApplicantReview({ jobApplicationId }: ApplicantReviewProps) {
  const router = useRouter();
  const review = useApplicantReview(jobApplicationId);
  const [isListOpen, setIsListOpen] = useState(false);
  const [isRejectOpen, setIsRejectOpen] = useState(false);
  const [isMobileListExpanded, setIsMobileListExpanded] = useState(false);

  const { application, applicants, stage } = review;

  if (review.isApplicationPending || review.isApplicationRetrying) {
    return <ReviewLoadingState label="Loading application…" isFullPage />;
  }

  if (!application || review.isApplicationError) {
    return (
      <ReviewEmptyState
        icon={FileX}
        title="We couldn't open this application"
        description="It may have been withdrawn or removed, or the link may be incorrect. If you followed a valid link, try again in a moment."
        actions={[
          {
            label: "Back to Applications",
            onClick: () => router.push(PATHS.EMPLOYER.APPLICATIONS),
          },
          { label: "Try again", onClick: review.retryApplication },
        ]}
      />
    );
  }

  const name = getApplicantName(application);
  const stageLabel = APPLICATION_STATUS_LABELS[stage];
  const contextLabel = `${stageLabel} · ${review.sort.label}`;
  const hasRefinements = review.activeFilterCount > 0;
  const suggestedStage =
    stage === JobApplicationStatusEnum.APPLIED
      ? JobApplicationStatusEnum.SHORTLISTED
      : JobApplicationStatusEnum.APPLIED;
  const isRecordVisible =
    review.isListError ||
    (!review.isReviewComplete &&
      (applicants.length > 0 || review.anchorIndex !== null));

  const announceChange = (
    change: StatusChangeResult,
    applicantName: string,
  ) => {
    const targetLabel = APPLICATION_STATUS_LABELS[change.to];

    if (!change.isSuccess) {
      toast.error("The stage couldn't be updated", {
        description: change.currentStatus
          ? `${applicantName} is in ${APPLICATION_STATUS_LABELS[change.currentStatus]}.`
          : `${applicantName}'s current stage couldn't be confirmed.`,
        action: {
          label: "Retry",
          onClick: () => void decide(change.to, change.rejection),
        },
      });
      return;
    }

    if (change.isNoteSaveFailed) {
      toast.warning(
        `${applicantName} was rejected, but the team note couldn't be saved. Add it again under Team Notes.`,
      );
    }

    const undo = async () => {
      const { outcome, currentStatus } = await review.undoStatusChange(change);
      if (outcome === "undone") return;
      if (outcome === "busy") {
        toast.info(STATUS_CHANGE_IN_PROGRESS_MESSAGE);
        return;
      }

      const canRetry = !currentStatus || currentStatus === change.to;
      toast.error("Undo failed", {
        description: currentStatus
          ? `${applicantName} is in ${APPLICATION_STATUS_LABELS[currentStatus]}.`
          : `${applicantName}'s current stage couldn't be confirmed.`,
        action: canRetry
          ? { label: "Retry", onClick: () => void undo() }
          : undefined,
      });
    };

    toast.success(`${applicantName} was moved to ${targetLabel}.`, {
      description: change.rejection
        ? "Undo restores the stage. The rejection reason stays on the application."
        : undefined,
      action: { label: "Undo", onClick: () => void undo() },
      cancel: {
        label: `View ${targetLabel}`,
        onClick: () =>
          review.openApplicant(change.jobApplicationId, {
            [APPLICANT_REVIEW_PARAMS.STAGE]: change.to,
          }),
      },
    });
  };

  const decide = async (
    to: JobApplicationStatusEnum,
    rejection?: RejectionDetails,
  ) => {
    const result = await review.changeStatus(to, rejection);
    if (result === "busy") {
      toast.info(STATUS_CHANGE_IN_PROGRESS_MESSAGE);
      return;
    }
    if (result === "unavailable") {
      toast.error(DEFAULT_API_ERROR_MESSAGE);
      return;
    }

    announceChange(result, name);
    if (result.isSuccess && to === JobApplicationStatusEnum.REJECTED) {
      setIsRejectOpen(false);
    }
  };

  const switchJob = async (jobId: string) => {
    const result = await review.switchJob(jobId);

    if (result === "empty") {
      toast.info("No one has applied to that job yet.");
    } else if (result === "failed") {
      toast.error("That job's applicants couldn't be loaded", {
        description: "You're still reviewing this job. Try again in a moment.",
        action: { label: "Retry", onClick: () => void switchJob(jobId) },
      });
    }
  };

  const handleAction = (to: JobApplicationStatusEnum) => {
    if (to === JobApplicationStatusEnum.REJECTED) {
      setIsRejectOpen(true);
      return;
    }
    void decide(to);
  };

  const renderEmptyState = () => {
    if (review.isListPending || review.isListError || isRecordVisible) {
      return null;
    }

    if (review.isReviewComplete) {
      return (
        <ReviewEmptyState
          eyebrow="Review complete"
          title="You've reached the end of this list"
          description={`Everyone in ${stageLabel} that matches your filters has been reviewed.`}
          actions={[
            { label: "Back to first applicant", onClick: review.restartReview },
            {
              label: `Review ${APPLICATION_STATUS_LABELS[suggestedStage]}`,
              onClick: () => review.setStage(suggestedStage),
            },
          ]}
        />
      );
    }

    if (hasRefinements) {
      return (
        <ReviewEmptyState
          icon={SearchX}
          title="No applicants match your filters"
          description="Try removing a filter."
          actions={[{ label: "Clear filters", onClick: review.clearFilters }]}
        />
      );
    }

    if (stage === JobApplicationStatusEnum.APPLIED) {
      return (
        <ReviewEmptyState
          icon={Users}
          title="No new applicants"
          description="New applicants for this job will appear here as soon as they apply."
          actions={[
            {
              label: "View Job",
              onClick: () =>
                router.push(getEmployerJobDetailLink(application.job.jobId)),
            },
          ]}
        />
      );
    }

    return (
      <ReviewEmptyState
        icon={UserX}
        title={`No applicants in ${stageLabel}`}
        description={`Applicants you move to ${stageLabel} will appear here.`}
        actions={[
          {
            label: "Review Applied",
            onClick: () => review.setStage(JobApplicationStatusEnum.APPLIED),
          },
        ]}
      />
    );
  };

  const mobileApplicants = isMobileListExpanded
    ? applicants
    : applicants.slice(0, APPLICANT_REVIEW_MOBILE_LIST_COUNT);
  const hiddenMobileCount =
    applicants.length - APPLICANT_REVIEW_MOBILE_LIST_COUNT;

  return (
    <div className="flex flex-col gap-5 md:gap-6">
      <ReviewJobContext
        jobId={application.job.jobId}
        jobTitle={application.job.title}
        job={review.job}
        jobs={review.jobs}
        isJobsError={review.isJobsError}
        isJobsRetrying={review.isJobsRetrying}
        onRetryJobs={review.retryJobs}
        isSwitchDisabled={review.isDeciding}
        applicantCount={review.jobApplicantCount}
        isLoading={review.isJobContextPending}
        onJobChange={(jobId) => {
          if (jobId !== application.job.jobId) void switchJob(jobId);
        }}
      />

      <div className="flex flex-col gap-5 md:sticky md:top-header md:z-10 md:-mx-10 md:gap-4 md:border-b md:border-border-subtle md:bg-background md:px-10 md:pt-2 md:pb-4 xl:-mx-12 xl:px-12">
        <ReviewStageTabs
          value={stage}
          counts={review.stageCounts}
          isDisabled={review.isDeciding}
          onValueChange={review.setStage}
        />

        <ReviewToolbar
          navigation={
            <ReviewNavigator
              total={applicants.length}
              isCountUnavailable={review.isListPending || review.isListError}
              selectedIndex={review.selectedIndex}
              isReviewComplete={review.isReviewComplete}
              contextLabel={contextLabel}
              hasPrevious={review.hasPrevious}
              hasNext={review.hasNext}
              onPrevious={review.goPrevious}
              onNext={review.goNext}
            />
          }
          onViewAll={() => setIsListOpen(true)}
          sort={review.sort}
          onSortChange={review.setSort}
          listQuery={review.listQuery}
          stage={stage}
          filters={review.filters}
          activeFilterCount={review.activeFilterCount}
          onFiltersChange={review.changeFilters}
          resultCount={applicants.length}
          isDisabled={review.isDeciding}
        />
      </div>

      <div
        id="applicant-review-panel"
        role="tabpanel"
        tabIndex={0}
        aria-label={`${stageLabel} applicants`}
        className="flex flex-col gap-5 md:gap-6"
      >
        {review.isListError && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-destructive bg-destructive-subtle p-3"
          >
            <p className="text-body-sm text-foreground">
              Applicants couldn&apos;t be loaded, so moving between applicants
              is paused.
            </p>
            <Button
              size="sm"
              variant="ghost"
              loading={review.isListRetrying}
              onClick={() => void review.retryList()}
            >
              Try again
            </Button>
          </div>
        )}

        {renderEmptyState()}

        {review.isListPending && (
          <ReviewLoadingState label="Loading applicants…" />
        )}

        {!review.isListPending && isRecordVisible && (
          <div
            aria-label={`Candidate record: ${name}`}
            className="flex flex-col gap-5 md:gap-6"
          >
            {application.status && application.status !== stage && (
              <p
                role="status"
                className="rounded-lg border border-border bg-muted p-3 text-body-sm text-foreground"
              >
                {name} is now in {APPLICATION_STATUS_LABELS[application.status]}
                .
                {review.hasNext && ` Use Next to keep reviewing ${stageLabel}.`}
              </p>
            )}
            <CandidateRecordHeader
              application={application}
              pendingStatus={review.pendingStatus}
              onAction={handleAction}
              onAddNote={() => scrollToSection("team-notes-heading")}
              onViewActivity={() => scrollToSection("activity-history-heading")}
            />
            <CandidateRecord application={application} />
            {application.status && (
              <ReviewDispositionBar
                applicantName={name}
                status={application.status}
                pendingStatus={review.pendingStatus}
                isAutoAdvance={review.isAutoAdvance}
                isAutoAdvanceDisabled={review.isDeciding}
                onAutoAdvanceChange={review.setAutoAdvance}
                onAction={handleAction}
              />
            )}
          </div>
        )}

        {applicants.length > 0 && (
          <section
            aria-label="Applicants in this view"
            className="rounded-xl border border-border bg-card md:hidden"
          >
            <h3 className="border-b border-border-subtle p-4 text-body-md font-semibold">
              {stageLabel} applicants
            </h3>
            <ul className="flex flex-col gap-2.5 p-4">
              {mobileApplicants.map((applicant) => (
                <li key={applicant.jobApplicationId}>
                  <ReviewListItem
                    applicant={applicant}
                    isSelected={applicant.jobApplicationId === jobApplicationId}
                    isDisabled={review.isDeciding}
                    onSelect={(id) => review.openApplicant(id)}
                  />
                </li>
              ))}
            </ul>
            {hiddenMobileCount > 0 && (
              <Button
                variant="tertiary"
                fullWidth
                aria-expanded={isMobileListExpanded}
                onClick={() => setIsMobileListExpanded((value) => !value)}
                className="rounded-t-none border-t border-border-subtle"
              >
                {isMobileListExpanded
                  ? "Show fewer applicants"
                  : pluralize({
                      length: hiddenMobileCount,
                      singular: "Show 1 more applicant",
                      plural: `Show ${hiddenMobileCount} more applicants`,
                      empty: "Show all applicants",
                    })}
              </Button>
            )}
          </section>
        )}
      </div>

      <ReviewListDrawer
        open={isListOpen}
        onOpenChange={setIsListOpen}
        applicants={applicants}
        selectedId={jobApplicationId}
        contextLabel={contextLabel}
        isDisabled={review.isDeciding}
        onSelect={(id) => review.openApplicant(id)}
      />

      <RejectApplicantDialog
        isOpen={isRejectOpen}
        onClose={() => setIsRejectOpen(false)}
        applicantName={name}
        jobTitle={application.job.title}
        isPending={review.pendingStatus === JobApplicationStatusEnum.REJECTED}
        onConfirm={(details) =>
          void decide(JobApplicationStatusEnum.REJECTED, details)
        }
      />
    </div>
  );
}
