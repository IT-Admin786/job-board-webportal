"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, FormProvider, useForm, useWatch } from "react-hook-form";

import { InputWithLabel, ModalHeader } from "@/components/common";
import { Button, DialogFooter } from "@/components/ui";

import { JOB_SCREENING_QUESTION_MAX_LENGTH } from "@/lib/constants";
import {
  JobScreeningQuestion,
  jobScreeningQuestionSchema,
} from "@/lib/schemas";
import { JobScreeningQuestionTemplateEnum } from "@/lib/types";
import { cn, isJobScreeningOptionType } from "@/lib/utils";
import { JobScreeningEssentialField } from "./job-screening-essential-field";
import { JobScreeningQuestionAnswerFields } from "./job-screening-question-answer-fields";
import { JobScreeningQuestionOptions } from "./job-screening-question-options";
import { JobScreeningResponseTypeField } from "./job-screening-response-type-field";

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
    mode: "onChange",
    resolver: zodResolver(jobScreeningQuestionSchema),
    defaultValues,
  });
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = form;
  const responseType = useWatch({ control, name: "responseType" });
  const hasOptions = isJobScreeningOptionType(responseType);

  const operation = isEdit ? "Update" : "Add";
  const { template, screeningQuestionId } = defaultValues;
  const isCustom =
    !screeningQuestionId &&
    (!template || template === JobScreeningQuestionTemplateEnum.CUSTOM);
  // A new custom question starts by picking how applicants answer.
  const [isPickingResponseType, setIsPickingResponseType] = useState(
    isCustom && !isEdit,
  );

  const onFormSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.stopPropagation();

    return handleSubmit(onSave)(event);
  };

  return (
    <>
      <ModalHeader
        title={`${operation} Screening Question`}
        subtitle={
          isPickingResponseType
            ? "Choose how applicants answer the question."
            : "Set the question and the answer you want."
        }
      />

      <FormProvider {...form}>
        {isPickingResponseType ? (
          <div className="flex flex-col gap-6">
            <JobScreeningResponseTypeField />

            <DialogFooter>
              <Button onClick={() => setIsPickingResponseType(false)}>
                Next
              </Button>
            </DialogFooter>
          </div>
        ) : (
          <form className="flex flex-col gap-6" onSubmit={onFormSubmit}>
            <div className={cn("grid gap-6", hasOptions && "md:grid-cols-2")}>
              <div className="flex flex-col gap-3">
                <Controller
                  name="question"
                  control={control}
                  render={({ field, fieldState }) => (
                    <InputWithLabel
                      label={`Question (${field.value.length}/${JOB_SCREENING_QUESTION_MAX_LENGTH})`}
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

                <JobScreeningQuestionAnswerFields />

                <JobScreeningEssentialField
                  className={cn(hasOptions && "max-md:hidden")}
                />
              </div>

              {hasOptions && (
                <>
                  <JobScreeningQuestionOptions />
                  <JobScreeningEssentialField className="md:hidden" />
                </>
              )}
            </div>

            <DialogFooter>
              {isCustom && (
                <Button
                  variant="secondary"
                  disabled={isSubmitting}
                  onClick={() => setIsPickingResponseType(true)}
                >
                  Back
                </Button>
              )}
              <Button type="submit" loading={isSubmitting}>
                {operation} Question
              </Button>
            </DialogFooter>
          </form>
        )}
      </FormProvider>
    </>
  );
}
