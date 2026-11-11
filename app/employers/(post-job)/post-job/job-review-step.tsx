"use client";

import type { ReactNode } from "react";
import { Control, useWatch } from "react-hook-form";

import { Badge, Button } from "@/components/ui";

import {
  DateFormat,
  JOB_SCREENING_RESPONSE_TYPE_LABELS,
} from "@/lib/constants";
import {
  JobAddress,
  JobCompensation,
  JobDescription,
  JobDetails,
  JobScreeningQuestions,
} from "@/lib/schemas";
import {
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
  JobShowPayByEnum,
  PostJobStepEnum,
} from "@/lib/types";
import {
  getEnumLabel,
  getJobAddressLabel,
  getJobLocationAddress,
  getJobPayLabel,
  getJobScreeningIdealAnswerLabel,
  renderHtml,
  safeDateFormat,
  safeDateParse,
} from "@/lib/utils";
import { PostJobStepHeader } from "./post-job-step-header";

interface JobReviewStepProps {
  detailControl: Control<JobDetails>;
  compensationControl: Control<JobCompensation>;
  descriptionControl: Control<JobDescription>;
  screeningControl: Control<JobScreeningQuestions>;
  categoryLabel?: string;
  profileLabel?: string;
  schoolAddress: JobAddress | null;
  onEditStep: (step: number) => void;
}

interface ReviewSectionProps {
  title: string;
  editLabel: string;
  onEdit: () => void;
  children: ReactNode;
}

interface ReviewItemProps {
  label: string;
  value?: ReactNode;
}

const DESCRIPTION_SECTIONS: { key: keyof JobDescription; title: string }[] = [
  { key: "description", title: "About This Role" },
  { key: "responsibilities", title: "Responsibilities" },
  { key: "requirements", title: "Requirements" },
  { key: "preferredQualifications", title: "Preferred Qualifications" },
  { key: "benefits", title: "Benefits" },
  { key: "workSchedule", title: "Work Schedule" },
];

function ReviewSection({
  title,
  editLabel,
  onEdit,
  children,
}: ReviewSectionProps) {
  return (
    <section className="flex flex-col gap-3 rounded-xl border border-border p-4 sm:p-5">
      <header className="flex items-center justify-between gap-3">
        <h3 className="min-w-0 text-heading-sm font-semibold break-words text-foreground">
          {title}
        </h3>
        <Button
          variant="link"
          size="sm"
          aria-label={editLabel}
          onClick={onEdit}
        >
          Edit
        </Button>
      </header>
      {children}
    </section>
  );
}

function ReviewItem({ label, value }: ReviewItemProps) {
  return (
    <div>
      <dt className="text-label-sm text-muted-foreground">{label}</dt>
      <dd className="text-body-md text-foreground">{value || "-"}</dd>
    </div>
  );
}

export function JobReviewStep({
  detailControl,
  compensationControl,
  descriptionControl,
  screeningControl,
  categoryLabel,
  profileLabel,
  schoolAddress,
  onEditStep,
}: JobReviewStepProps) {
  const details = useWatch({ control: detailControl }) as JobDetails;
  const compensation = useWatch({
    control: compensationControl,
  }) as JobCompensation;
  const description = useWatch({
    control: descriptionControl,
  }) as JobDescription;
  const { screeningQuestions } = useWatch({
    control: screeningControl,
  }) as JobScreeningQuestions;

  const jobLocation = getJobAddressLabel(
    getJobLocationAddress(details, schoolAddress),
  );
  const deadline = safeDateFormat(
    safeDateParse(details.expiresAt, DateFormat.DATE_IN_Y_M_D),
    DateFormat.DATE,
  );
  const editDetails = () => onEditStep(PostJobStepEnum.DETAILS);
  const editCompensation = () => onEditStep(PostJobStepEnum.COMPENSATION);
  const editDescription = () => onEditStep(PostJobStepEnum.DESCRIPTION);

  return (
    <>
      <PostJobStepHeader
        title="Review"
        description="This is how candidates will see your job. Check each section, then publish or save it as a draft."
      />

      <ReviewSection
        title={details.title}
        editLabel="Edit job details"
        onEdit={editDetails}
      >
        <p className="text-body-md text-muted-foreground">
          {[categoryLabel, jobLocation].filter(Boolean).join(" · ")}
        </p>
        <p className="text-heading-sm font-semibold text-primary">
          {getJobPayLabel(compensation)}
        </p>
        <ul aria-label="Job tags" className="flex flex-wrap gap-2">
          {compensation.contractType && (
            <li>
              <Badge tone="info">
                {getEnumLabel(JobContractTypeEnum, compensation.contractType)}
              </Badge>
            </li>
          )}
          <li>
            <Badge tone="accent">
              {getEnumLabel(JobLocationTypeEnum, details.locationType)}
            </Badge>
          </li>
          {details.urgentlyNeeded && (
            <li>
              <Badge tone="warning">Urgently Hiring</Badge>
            </li>
          )}
        </ul>
      </ReviewSection>

      <ReviewSection
        title="Job Details"
        editLabel="Edit job details"
        onEdit={editDetails}
      >
        <dl className="grid gap-4 sm:grid-cols-2">
          <ReviewItem label="Job Profile" value={profileLabel} />
          <ReviewItem label="Category" value={categoryLabel} />
          <ReviewItem
            label="Number of Openings"
            value={details.noOfPositions}
          />
          <ReviewItem
            label="Work Model"
            value={getEnumLabel(JobLocationTypeEnum, details.locationType)}
          />
          <ReviewItem label="Location" value={jobLocation} />
          <ReviewItem label="Application Deadline" value={deadline} />
          <ReviewItem
            label="Expected Hours per Week"
            value={description.expectedHours}
          />
        </dl>
      </ReviewSection>

      <ReviewSection
        title="Compensation"
        editLabel="Edit compensation"
        onEdit={editCompensation}
      >
        <dl className="grid gap-4 sm:grid-cols-2">
          <ReviewItem
            label="Employment Type"
            value={
              compensation.contractType &&
              getEnumLabel(JobContractTypeEnum, compensation.contractType)
            }
          />
          <ReviewItem
            label="Pay Type"
            value={
              compensation.showPayBy &&
              getEnumLabel(JobShowPayByEnum, compensation.showPayBy)
            }
          />
          <ReviewItem label="Pay" value={getJobPayLabel(compensation)} />
          <ReviewItem
            label="Payment Cycle"
            value={
              compensation.paymentCycle &&
              getEnumLabel(JobPayCycleEnum, compensation.paymentCycle)
            }
          />
        </dl>
      </ReviewSection>

      {DESCRIPTION_SECTIONS.map(({ key, title }) => {
        const content = renderHtml(description[key]?.toString());

        return content ? (
          <ReviewSection
            key={key}
            title={title}
            editLabel={`Edit ${title.toLowerCase()}`}
            onEdit={editDescription}
          >
            <div className="rich-text text-body-md text-foreground">
              {content}
            </div>
          </ReviewSection>
        ) : null;
      })}

      <ReviewSection
        title={`Screening Questions (${screeningQuestions.length})`}
        editLabel="Edit screening questions"
        onEdit={() => onEditStep(PostJobStepEnum.SCREENING)}
      >
        {screeningQuestions.length ? (
          <ol className="flex flex-col gap-3">
            {screeningQuestions.map((question, index) => (
              <li
                key={question.jobScreeningQuestionId ?? index}
                className="flex flex-col gap-1 rounded-lg bg-muted p-3"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>
                    {JOB_SCREENING_RESPONSE_TYPE_LABELS[question.responseType]}
                  </Badge>
                  {question.isEssential && (
                    <Badge tone="warning">Deal Breaker</Badge>
                  )}
                </div>
                <p className="text-body-md font-medium">
                  {index + 1}. {question.question}
                </p>
                <p className="text-body-sm text-muted-foreground">
                  Ideal answer: {getJobScreeningIdealAnswerLabel(question)}
                </p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-body-sm text-muted-foreground">
            No screening questions added.
          </p>
        )}
      </ReviewSection>
    </>
  );
}
