import type { Route } from "next";

import {
  DateFormat,
  DEFAULT_EMPLOYER_JOB_FILTERS,
  EMPLOYER_JOB_SORT_OPTIONS,
  FALLBACK_VALUE,
  MATCH_SCORE_THRESHOLDS,
  PATHS,
} from "@/lib/constants";
import {
  ApiJobPerformance,
  ApiScreeningQuestion,
  jobStatusSchema,
} from "@/lib/schemas";
import {
  EmployerJobsSearchState,
  JobPerformanceSortByEnum,
  JobStatusEnum,
  ScreeningQuestionInputTypeEnum,
} from "@/lib/types";
import { getYesNoLabel, safeDateFormat } from "./common";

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

/**
 * An open job at a school staff haven't verified yet. It stays hidden from
 * candidates until the school is verified.
 */
export function isJobVerificationPending({
  status,
  school,
}: Pick<ApiJobPerformance, "status" | "school">) {
  return status === JobStatusEnum.OPEN && Boolean(school && !school.verifiedAt);
}

/** Whether candidates can see the job on the public site. */
export function isJobLive(job: Pick<ApiJobPerformance, "status" | "school">) {
  return job.status === JobStatusEnum.OPEN && !isJobVerificationPending(job);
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

/** Reads the employer jobs list state from the URL, ignoring invalid values. */
export function parseEmployerJobsSearchParams(
  searchParams: URLSearchParams,
): EmployerJobsSearchState {
  const status = jobStatusSchema.safeParse(searchParams.get("status")).data;
  const sortOption = EMPLOYER_JOB_SORT_OPTIONS.find(
    ({ value }) => value === searchParams.get("sortBy"),
  );
  const page = Number(searchParams.get("page"));

  return {
    search: searchParams.get("search") ?? "",
    filters: status ? { status } : DEFAULT_EMPLOYER_JOB_FILTERS,
    sortBy: sortOption?.value ?? JobPerformanceSortByEnum.MOST_RECENT,
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}
