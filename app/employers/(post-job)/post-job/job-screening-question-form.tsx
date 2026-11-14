"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, FormProvider, useForm } from "react-hook-form";

import { InputWithLabel, ModalHeader } from "@/components/common";
import { Badge, Button, DialogFooter } from "@/components/ui";

import {
  JOB_SCREENING_QUESTION_MAX_LENGTH,
  JOB_SCREENING_QUESTION_TEMPLATE_LABELS,
} from "@/lib/constants";
import {
  JobScreeningQuestion,
  jobScreeningQuestionSchema,
} from "@/lib/schemas";
import { JobScreeningQuestionTemplateEnum } from "@/lib/types";
import { JobScreeningQuestionAnswerFields } from "./job-screening-question-answer-fields";

interface JobScreeningQuestionFormProps {
  defaultValues: JobScreeningQuestion;
  isEdit: boolean;
  onSave: (question: JobScreeningQuestion) => Promise<void>;
}

export function JobScreeningQuestionForm({
  defaultValues,
  isEdit,
  onSave,
}: JobScreeningQuestionFormProps) {
  const form = useForm<JobScreeningQuestion>({
    resolver: zodResolver(jobScreeningQuestionSchema),
    defaultValues,
  });
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = form;

  const operation = isEdit ? "Update" : "Add";
  const { template } = defaultValues;
  const isCustom =
    !template || template === JobScreeningQuestionTemplateEnum.CUSTOM;

  const onFormSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.stopPropagation();

    return handleSubmit(onSave)(event);
  };

  return (
    <>
      <ModalHeader
        title={`${operation} Screening Question`}
        subtitle="Set the question and the answer you want."
      />

      <FormProvider {...form}>
        <form className="flex flex-col gap-6" onSubmit={onFormSubmit}>
          <div className="flex flex-col gap-3">
            {template && !isCustom && (
              <Badge tone="primary" className="w-fit">
                Starting from:{" "}
                {JOB_SCREENING_QUESTION_TEMPLATE_LABELS[template]}
              </Badge>
            )}
            <Controller
              name="question"
              control={control}
              render={({ field, fieldState }) => (
                <InputWithLabel
                  label={`Question (${field.value.length}/${JOB_SCREENING_QUESTION_MAX_LENGTH})`}
                  description="Applicants see this when they apply. Keep it to one clear question."
                  required
                  error={fieldState.error?.message}
                  inputProps={{
                    ...field,
                    invalid: fieldState.invalid,
                    placeholder:
                      "e.g. Do you hold a valid state teaching certificate?",
                    maxLength: JOB_SCREENING_QUESTION_MAX_LENGTH,
                    autoComplete: "off",
                  }}
                />
              )}
            />
          </div>

          <JobScreeningQuestionAnswerFields isCustom={isCustom} />

          <DialogFooter>
            <Button type="submit" loading={isSubmitting}>
              {operation} Question
            </Button>
          </DialogFooter>
        </form>
      </FormProvider>
    </>
  );
}
