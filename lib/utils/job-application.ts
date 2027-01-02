import { SCREENING_BOOLEAN_ANSWER_OPTIONS } from "@/lib/constants/job-applications";
import {
  ApiApplicantScreeningQuestion,
  JobApplicationScreeningAnswer,
} from "@/lib/schemas";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types";
import { JobApplicationScreeningAnswerPayload } from "@/lib/types/job-application";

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
    question.questionInputType === JobScreeningQuestionInputTypeEnum.BOOLEAN
      ? SCREENING_BOOLEAN_ANSWER_OPTIONS
      : question.options;

  return options.find((option) => option.value === value)?.label ?? value;
}

/** One payload per answered question, and one per checked option of a checkbox question. */
export function getScreeningAnswerPayloads(
  questions: ApiApplicantScreeningQuestion[],
  answers: JobApplicationScreeningAnswer[],
): JobApplicationScreeningAnswerPayload[] {
  return answers.flatMap((answer) => {
    const question = questions.find(
      ({ jobScreeningQuestionId }) =>
        jobScreeningQuestionId === answer.jobScreeningQuestionId,
    );

    if (question === undefined) {
      return [];
    }

    const values =
      answer.questionInputType === JobScreeningQuestionInputTypeEnum.CHECKBOX
        ? answer.values
        : [answer.value.trim()].filter(Boolean);

    return values.map((value) => ({
      jobScreeningQuestionId: question.jobScreeningQuestionId,
      answerLabel: getScreeningAnswerLabel(question, value),
      answerValue: value,
    }));
  });
}
