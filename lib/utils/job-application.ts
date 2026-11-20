import { SCREENING_BOOLEAN_ANSWER_OPTIONS } from "@/lib/constants/job-applications";
import {
  ApiApplicantScreeningQuestion,
  JobApplicationScreeningAnswer,
} from "@/lib/schemas";
import { ScreeningQuestionInputTypeEnum } from "@/lib/types";
import { JobApplicationQuestionAnswerPayload } from "@/lib/types/job-application";

export function getScreeningAnswerDefaultValues(
  questions: ApiApplicantScreeningQuestion[],
): JobApplicationScreeningAnswer[] {
  return questions.map(
    ({ jobScreeningQuestionId, questionInputType, isRequired }) => ({
      jobScreeningQuestionId,
      questionInputType,
      isRequired,
      value: "",
      values: [],
    }),
  );
}

function getScreeningAnswerLabel(
  question: ApiApplicantScreeningQuestion,
  value: string,
) {
  const options =
    question.questionInputType === ScreeningQuestionInputTypeEnum.BOOLEAN
      ? SCREENING_BOOLEAN_ANSWER_OPTIONS
      : question.options;

  return options.find((option) => option.value === value)?.label ?? value;
}

/** One payload per answered question, and one per checked option of a checkbox question. */
export function getScreeningAnswerPayloads(
  jobApplicationId: string,
  questions: ApiApplicantScreeningQuestion[],
  answers: JobApplicationScreeningAnswer[],
): JobApplicationQuestionAnswerPayload[] {
  return answers.flatMap((answer) => {
    const question = questions.find(
      ({ jobScreeningQuestionId }) =>
        jobScreeningQuestionId === answer.jobScreeningQuestionId,
    );

    if (!question) {
      return [];
    }

    const values =
      answer.questionInputType === ScreeningQuestionInputTypeEnum.CHECKBOX
        ? answer.values
        : [answer.value.trim()].filter(Boolean);

    return values.map((value) => ({
      jobApplicationId,
      jobScreeningQuestionId: question.jobScreeningQuestionId,
      answerLabel: getScreeningAnswerLabel(question, value),
      answerValue: value,
    }));
  });
}
