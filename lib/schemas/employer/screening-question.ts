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
  screeningQuestionId: uuidSchema({ name: "Screening Question ID" }).nullish(),
  question: stringSchema({ name: "Question" }),
  questionInputType: z.enum(ScreeningQuestionInputTypeEnum),
  dealBreaker: z.boolean(),
  isRequired: z.boolean(),
  minValue: numberSchema({ name: "Minimum Value" }).nullish(),
  maxValue: numberSchema({ name: "Maximum Value" }).nullish(),
  options: z.array(screeningQuestionOptionApiSchema),
  idealAnswers: z.array(screeningIdealAnswerApiSchema),
  isMatched: z.boolean().nullish(),
});

export type ApiScreeningQuestion = z.infer<typeof screeningQuestionApiSchema>;

export const screeningQuestionListApiSchema = z.array(
  screeningQuestionApiSchema,
);
