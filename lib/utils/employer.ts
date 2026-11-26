import type { Route } from "next";

import {
  DateFormat,
  FALLBACK_VALUE,
  MATCH_SCORE_THRESHOLDS,
  PATHS,
  SCREENING_YES_ANSWERS,
} from "@/lib/constants";
import {
  ApiApplicantScreeningAnswer,
  ApiScreeningAnsweredQuestion,
  ApiScreeningQuestion,
} from "@/lib/schemas";
import { MatchCriterion, ScreeningQuestionInputTypeEnum } from "@/lib/types";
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
      return getYesNoLabel(
        SCREENING_YES_ANSWERS.includes(answers[0].toLowerCase()),
      );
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

/**
 * Whether the applicant's answers meet the question's ideal answer or range.
 * null when the question has neither, or wasn't answered, so it isn't scored.
 */
export function isScreeningAnswerIdeal({
  idealAnswers,
  minValue,
  maxValue,
  applicationAnswers,
}: Pick<
  ApiScreeningAnsweredQuestion,
  "idealAnswers" | "minValue" | "maxValue" | "applicationAnswers"
>): boolean | null {
  const hasIdealAnswer =
    idealAnswers.length > 0 || minValue != null || maxValue != null;

  if (!hasIdealAnswer || applicationAnswers.length === 0) return null;

  return applicationAnswers.every(({ isIdeal }) => isIdeal);
}

export function getScreeningAnswerLabel(
  answers: ApiApplicantScreeningAnswer[],
) {
  return (
    answers.map(({ answerLabel }) => answerLabel).join(", ") || FALLBACK_VALUE
  );
}

/** The scored screening questions, as criteria for the match score card. */
export function getScreeningMatchCriteria(
  questions: ApiScreeningAnsweredQuestion[],
): MatchCriterion[] {
  return questions.flatMap((question) => {
    const isMet = isScreeningAnswerIdeal(question);

    return isMet === null
      ? []
      : [
          {
            id: question.jobScreeningQuestionId,
            label: question.question,
            response: getScreeningAnswerLabel(question.applicationAnswers),
            requirement: getScreeningIdealAnswerLabel(question),
            isMet,
          },
        ];
  });
}
