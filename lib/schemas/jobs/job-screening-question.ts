import { z } from "zod";

import { stringSchema, uuidSchema } from "@/lib/schemas/common";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types";

const applicantScreeningQuestionOptionApiSchema = z.object({
  jobScreeningQuestionOptionId: uuidSchema({ name: "Option ID" }),
  value: stringSchema({ name: "Option Value" }),
  label: stringSchema({ name: "Option Label" }),
});

/** A row of GET /jobs/:jobId/screening-questions. Ideal answers are never sent to applicants. */
export const applicantScreeningQuestionApiSchema = z.object({
  jobScreeningQuestionId: uuidSchema({ name: "Question ID" }),
  question: stringSchema({ name: "Question" }),
  questionInputType: z.enum(JobScreeningQuestionInputTypeEnum),
  isRequired: z.boolean(),
  options: z.array(applicantScreeningQuestionOptionApiSchema),
});

export type ApiApplicantScreeningQuestion = z.infer<
  typeof applicantScreeningQuestionApiSchema
>;

export const applicantScreeningQuestionListApiSchema = z.array(
  applicantScreeningQuestionApiSchema,
);

/** `values` holds the checked options of a checkbox question, `value` the answer of every other type. */
export const jobApplicationScreeningAnswerSchema = z
  .object({
    jobScreeningQuestionId: uuidSchema({ name: "Question ID" }),
    questionInputType: z.enum(JobScreeningQuestionInputTypeEnum),
    isRequired: z.boolean(),
    value: stringSchema({ name: "Answer" }),
    values: z.array(stringSchema()),
  })
  .superRefine((data, ctx) => {
    if (data.questionInputType === JobScreeningQuestionInputTypeEnum.CHECKBOX) {
      if (data.isRequired && data.values.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Select at least one option",
          path: ["values"],
        });
      }

      return;
    }

    const value = data.value.trim();

    if (value === "") {
      if (data.isRequired) {
        ctx.addIssue({
          code: "custom",
          message: "This question is required",
          path: ["value"],
        });
      }

      return;
    }

    if (
      data.questionInputType === JobScreeningQuestionInputTypeEnum.NUMERIC &&
      !Number.isFinite(Number(value))
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Enter a valid number",
        path: ["value"],
      });
    }
  });

export type JobApplicationScreeningAnswer = z.infer<
  typeof jobApplicationScreeningAnswerSchema
>;
