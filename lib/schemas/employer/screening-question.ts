import { z } from "zod";

import { numberSchema, stringSchema, uuidSchema } from "@/lib/schemas/common";
import { ScreeningQuestionInputTypeEnum } from "@/lib/types/job";

const screeningQuestionOptionApiSchema = z.object({
  jobScreeningQuestionOptionId: uuidSchema({ name: "Option ID" }),
  value: stringSchema({ name: "Option Value" }),
  label: stringSchema({ name: "Option Label" }),
});

const screeningIdealAnswerApiSchema = z.object({
  jobScreeningIdealAnswerId: uuidSchema({ name: "Ideal Answer ID" }),
  idealAnswer: stringSchema({ name: "Ideal Answer" }),
});

export const screeningQuestionApiSchema = z.object({
  jobScreeningQuestionId: uuidSchema({ name: "Question ID" }),
  question: stringSchema({ name: "Question" }),
  questionInputType: z.enum(ScreeningQuestionInputTypeEnum),
  dealBreaker: z.boolean(),
  isRequired: z.boolean(),
  minValue: numberSchema({ name: "Minimum Value" }).nullish(),
  maxValue: numberSchema({ name: "Maximum Value" }).nullish(),
  options: z.array(screeningQuestionOptionApiSchema),
  idealAnswers: z.array(screeningIdealAnswerApiSchema),
});

export type ApiScreeningQuestion = z.infer<typeof screeningQuestionApiSchema>;

const applicantScreeningAnswerApiSchema = z.object({
  jobApplicationQuestionAnswerId: uuidSchema({ name: "Answer ID" }),
  answerLabel: stringSchema({ name: "Answer Label" }),
  answerValue: stringSchema({ name: "Answer Value" }),
  isIdeal: z.boolean(),
});

export type ApiApplicantScreeningAnswer = z.infer<
  typeof applicantScreeningAnswerApiSchema
>;

/** A screening question with the answers the applicant submitted. */
export const screeningAnsweredQuestionApiSchema =
  screeningQuestionApiSchema.extend({
    applicationAnswers: z.array(applicantScreeningAnswerApiSchema),
  });

export type ApiScreeningAnsweredQuestion = z.infer<
  typeof screeningAnsweredQuestionApiSchema
>;
