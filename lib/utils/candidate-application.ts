import type { Route } from "next";

import {
  CANDIDATE_APPLICATION_DECIDED_STATUSES,
  CANDIDATE_APPLICATION_DECISION_STEP_ID,
  CANDIDATE_APPLICATION_REVIEWED_STEP,
  CANDIDATE_APPLICATION_STATUS_STEPS,
  CANDIDATE_APPLICATION_SUBMITTED_STEP,
  DateFormat,
  PATHS,
} from "@/lib/constants";
import type {
  ApiCandidateApplicationDetails,
  ApiCandidateApplicationTimelineStep,
} from "@/lib/schemas";
import {
  ApplicationTimelineStep,
  CandidateApplicationTimelineContent,
  JobApplicationActivityTypeEnum,
  JobApplicationStatusEnum,
} from "@/lib/types";
import { capitalize, removeDelimiters, safeDateFormat } from "./common";
import { formatMoneyRange, formatPayCycleSuffix } from "./format";

const EMPLOYER_FALLBACK_NAME = "The employer";

export function getCandidateApplicationDetailLink(
  jobApplicationId: string,
): Route {
  return PATHS.CANDIDATE.APPLICATION_DETAIL.replace(
    ":id",
    jobApplicationId,
  ) as Route;
}

function getTimelineContent({
  activityType,
  status,
}: ApiCandidateApplicationTimelineStep): CandidateApplicationTimelineContent | null {
  if (activityType === JobApplicationActivityTypeEnum.APPLIED) {
    return CANDIDATE_APPLICATION_SUBMITTED_STEP;
  }

  if (activityType === JobApplicationActivityTypeEnum.REVIEWED) {
    return CANDIDATE_APPLICATION_REVIEWED_STEP;
  }

  if (status && status !== JobApplicationStatusEnum.DRAFT) {
    return CANDIDATE_APPLICATION_STATUS_STEPS[status];
  }

  return null;
}

/**
 * The application's timeline, oldest first. Until the employer decides, the
 * latest step is the current one and a pending "Decision" step closes it.
 */
export function getCandidateApplicationTimeline({
  timeline,
  status,
  job,
}: ApiCandidateApplicationDetails): ApplicationTimelineStep[] {
  const schoolName = job.school?.name ?? EMPLOYER_FALLBACK_NAME;
  const isDecided = CANDIDATE_APPLICATION_DECIDED_STATUSES.includes(status);

  const steps = timeline.flatMap<ApplicationTimelineStep>((activity) => {
    const content = getTimelineContent(activity);

    if (!content) return [];

    return {
      id: activity.jobApplicationActivityId,
      title: content.title,
      description: content.getDescription(schoolName),
      timestampLabel: safeDateFormat(
        activity.createdAt,
        DateFormat.FULL_DATE_TIME,
      ),
      state: "complete",
    };
  });

  if (isDecided) return steps;

  const lastStep = steps.at(-1);

  if (lastStep) lastStep.state = "current";

  return [
    ...steps,
    {
      id: CANDIDATE_APPLICATION_DECISION_STEP_ID,
      title: "Decision",
      state: "pending",
    },
  ];
}

/** e.g. "$120,000 – $145,000/yr"; null when the pay is hidden or unknown. */
export function getJobSalaryLabel(
  {
    minPay,
    maxPay,
    doNotDisclosePay,
    showPayBy,
  }: Pick<
    ApiCandidateApplicationDetails["job"],
    "minPay" | "maxPay" | "doNotDisclosePay" | "showPayBy"
  >,
  isCompact = false,
): string | null {
  if (doNotDisclosePay || (!minPay && !maxPay)) return null;

  return `${formatMoneyRange(minPay, maxPay, isCompact)}${formatPayCycleSuffix(showPayBy)}`;
}

/** e.g. "Brooklyn, NY · Hybrid · Full time". */
export function getApplicationJobMetaLabel(
  job: ApiCandidateApplicationDetails["job"],
): string {
  const cityState = [
    job.address?.city,
    job.address?.stateCode || job.address?.state,
  ]
    .filter(Boolean)
    .join(", ");

  return [
    cityState,
    job.locationType && capitalize(removeDelimiters(job.locationType)),
    job.contractType && capitalize(removeDelimiters(job.contractType)),
  ]
    .filter(Boolean)
    .join(" · ");
}
