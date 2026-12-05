import { differenceInCalendarDays, startOfDay, subDays } from "date-fns";
import type { Route } from "next";

import {
  ANY_FILTER_OPTION,
  APPLIED_WITHIN_OPTIONS,
  CUSTOM_DATE_RANGE_OPTION,
  DateFormat,
  FALLBACK_VALUE,
  MATCH_SCORE_THRESHOLDS,
  PATHS,
  REJECTION_REMARK_SEPARATOR,
} from "@/lib/constants";
import { ApiApplicant, ApiScreeningQuestion } from "@/lib/schemas";
import { RejectionDetails, ScreeningQuestionInputTypeEnum } from "@/lib/types";
import { getFullName, getYesNoLabel, safeDateFormat } from "./common";

export function getEmployerApplicationDetailLink(
  jobApplicationId: string,
): Route {
  return PATHS.EMPLOYER.APPLICATION_DETAIL.replace(
    ":id",
    jobApplicationId,
  ) as Route;
}

/** Text colour for a match score: green when strong, amber when fair, red when weak. */
export function getEmployerJobDetailLink(jobId: string): Route {
  return PATHS.EMPLOYER.JOB_DETAIL.replace(":id", jobId) as Route;
}

/** The post job wizard, filled with a draft job to finish or update. */
export function getEmployerEditJobLink(jobId: string): Route {
  const query = new URLSearchParams({ jobId });

  return `${PATHS.EMPLOYER.POST_JOB}?${query}` as Route;
}

export function getEmployerJobPreviewLink(jobId: string): Route {
  return PATHS.EMPLOYER.JOB_PREVIEW.replace(":id", jobId) as Route;
}

/** The applications list, filtered to one job's applicants. */
export function getEmployerJobApplicationsLink(jobId: string): Route {
  const query = new URLSearchParams({ jobId });

  return `${PATHS.EMPLOYER.APPLICATIONS}?${query}` as Route;
}

export function getMatchScoreToneClassName(percent: number) {
  if (percent >= MATCH_SCORE_THRESHOLDS.STRONG) return "text-success";
  if (percent >= MATCH_SCORE_THRESHOLDS.FAIR) return "text-warning";

  return "text-destructive";
}

/** The ideal answer of a screening question, formatted for its input type. */
export function getScreeningIdealAnswerLabel({
  questionInputType,
  options,
  idealAnswers,
  minValue,
  maxValue,
}: ApiScreeningQuestion) {
  const answers = idealAnswers.map(({ idealAnswer }) => idealAnswer);

  if (questionInputType === ScreeningQuestionInputTypeEnum.NUMERIC) {
    if (minValue != null && maxValue != null)
      return `${minValue} – ${maxValue}`;
    if (minValue != null) return `At least ${minValue}`;
    if (maxValue != null) return `At most ${maxValue}`;
  }

  if (answers.length === 0) return FALLBACK_VALUE;

  switch (questionInputType) {
    case ScreeningQuestionInputTypeEnum.BOOLEAN:
      return getYesNoLabel(answers[0] === "true");
    case ScreeningQuestionInputTypeEnum.DATE:
      return safeDateFormat(answers[0], DateFormat.DATE);
    case ScreeningQuestionInputTypeEnum.RADIO:
    case ScreeningQuestionInputTypeEnum.CHECKBOX:
      return answers
        .map(
          (answer) =>
            options.find(({ value }) => value === answer)?.label ?? answer,
        )
        .join(", ");
    default:
      return answers.join(", ");
  }
}

/** The remark stored on a rejected application, e.g. "Position filled — Hired internally". */
export function getRejectionRemark({ reason, explanation }: RejectionDetails) {
  return explanation
    ? `${reason}${REJECTION_REMARK_SEPARATOR}${explanation}`
    : reason;
}

/** "First Last" for an applicant, without a trailing space when there's no last name. */
export function getApplicantName({
  firstName,
  lastName,
}: Pick<ApiApplicant, "firstName" | "lastName">) {
  return getFullName(firstName ?? "", lastName).trim();
}

/** The "Applied within" option for a date range: Any, a preset, or Custom range when no preset matches. */
export function getAppliedWithinValue(dateFrom?: Date, dateTo?: Date) {
  if (!dateFrom && !dateTo) return String(ANY_FILTER_OPTION.value);
  if (!dateFrom || dateTo) return String(CUSTOM_DATE_RANGE_OPTION.value);

  const days = String(differenceInCalendarDays(new Date(), dateFrom));

  return APPLIED_WITHIN_OPTIONS.some(({ value }) => String(value) === days)
    ? days
    : String(CUSTOM_DATE_RANGE_OPTION.value);
}

export function getAppliedWithinStartDate(value: string) {
  const days = Number(value);

  return Number.isNaN(days) ? undefined : startOfDay(subDays(new Date(), days));
}
