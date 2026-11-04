"use client";

import { Controller, useFormContext, useWatch } from "react-hook-form";

import { ChoiceCardGroup, InputWithLabel } from "@/components/common";

import {
  JOB_SCREENING_MIN_OPTIONS,
  JOB_SCREENING_NUMERIC_MATCH_OPTIONS,
  JOB_SCREENING_RESPONSE_TYPE_OPTIONS,
  JOB_SCREENING_YES_NO_ANSWER_OPTIONS,
} from "@/lib/constants";
import { JobScreeningQuestion } from "@/lib/schemas";
import {
  JobScreeningNumericMatchEnum,
  JobScreeningResponseTypeEnum,
  JobScreeningYesNoAnswerEnum,
} from "@/lib/types";
import { cn, isJobScreeningOptionType } from "@/lib/utils";
import { onlyPositiveInteger } from "@/lib/utils/validation";
import { JobScreeningOptionsField } from "./job-screening-options-field";
import { PostJobField } from "./post-job-field";

interface JobScreeningQuestionAnswerStepProps {
  isCustom: boolean;
}

const toNumberOrNull = (value: string) => (value === "" ? null : Number(value));

export function JobScreeningQuestionAnswerStep({
  isCustom,
}: JobScreeningQuestionAnswerStepProps) {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext<JobScreeningQuestion>();
  const [responseType, idealAnswers, isRange] = useWatch({
    control,
    name: ["responseType", "idealAnswers", "isRange"],
  });
  const hasOptions = isJobScreeningOptionType(responseType);

  const changeResponseType = (
    nextResponseType: JobScreeningResponseTypeEnum,
  ) => {
    const isOptionType = isJobScreeningOptionType(nextResponseType);

    setValue("responseType", nextResponseType, { shouldDirty: true });
    setValue(
      "idealAnswer",
      nextResponseType === JobScreeningResponseTypeEnum.YES_NO
        ? JobScreeningYesNoAnswerEnum.YES
        : null,
    );
    setValue(
      "isRange",
      nextResponseType === JobScreeningResponseTypeEnum.NUMERIC ? false : null,
    );
    setValue("minValue", null);
    setValue("maxValue", null);

    if (!isOptionType) {
      setValue("options", null);
      setValue("idealAnswers", null);
    } else if (!hasOptions) {
      setValue("options", Array(JOB_SCREENING_MIN_OPTIONS).fill(""));
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {isCustom && (
        <PostJobField name="responseType">
          <ChoiceCardGroup
            label="How should applicants answer?"
            required
            options={JOB_SCREENING_RESPONSE_TYPE_OPTIONS}
            value={responseType}
            onValueChange={changeResponseType}
            error={errors.responseType?.message}
          />
        </PostJobField>
      )}

      {responseType === JobScreeningResponseTypeEnum.YES_NO && (
        <PostJobField name="idealAnswer">
          <Controller
            name="idealAnswer"
            control={control}
            render={({ field, fieldState }) => (
              <ChoiceCardGroup
                label="Which answer are you hoping for?"
                required
                options={JOB_SCREENING_YES_NO_ANSWER_OPTIONS}
                value={field.value as JobScreeningYesNoAnswerEnum | null}
                onValueChange={field.onChange}
                error={fieldState.error?.message}
              />
            )}
          />
        </PostJobField>
      )}

      {responseType === JobScreeningResponseTypeEnum.NUMERIC && (
        <>
          <PostJobField name="isRange">
            <Controller
              name="isRange"
              control={control}
              render={({ field, fieldState }) => (
                <ChoiceCardGroup
                  label="Which numbers count as a match?"
                  options={JOB_SCREENING_NUMERIC_MATCH_OPTIONS}
                  value={
                    field.value
                      ? JobScreeningNumericMatchEnum.RANGE
                      : JobScreeningNumericMatchEnum.MINIMUM
                  }
                  onValueChange={(match) => {
                    const isRangeMatch =
                      match === JobScreeningNumericMatchEnum.RANGE;

                    field.onChange(isRangeMatch);

                    if (!isRangeMatch) {
                      setValue("maxValue", null);
                    }
                  }}
                  error={fieldState.error?.message}
                />
              )}
            />
          </PostJobField>

          <div className={cn("grid gap-4", isRange && "sm:grid-cols-2")}>
            <PostJobField name="minValue">
              <Controller
                name="minValue"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label={isRange ? "Lowest Value" : "Minimum Value"}
                    required={Boolean(isRange)}
                    error={fieldState.error?.message}
                    inputProps={{
                      ...field,
                      value: field.value ?? "",
                      onChange: (event) =>
                        field.onChange(toNumberOrNull(event.target.value)),
                      type: "number",
                      placeholder: "e.g. 2",
                      autoComplete: "off",
                      onKeyDown: onlyPositiveInteger,
                      invalid: fieldState.invalid,
                    }}
                  />
                )}
              />
            </PostJobField>

            {isRange && (
              <PostJobField name="maxValue">
                <Controller
                  name="maxValue"
                  control={control}
                  render={({ field, fieldState }) => (
                    <InputWithLabel
                      label="Highest Value"
                      required
                      error={fieldState.error?.message}
                      inputProps={{
                        ...field,
                        value: field.value ?? "",
                        onChange: (event) =>
                          field.onChange(toNumberOrNull(event.target.value)),
                        type: "number",
                        placeholder: "e.g. 10",
                        autoComplete: "off",
                        onKeyDown: onlyPositiveInteger,
                        invalid: fieldState.invalid,
                      }}
                    />
                  )}
                />
              </PostJobField>
            )}
          </div>
        </>
      )}

      {hasOptions && (
        <PostJobField name="idealAnswers">
          <PostJobField name="options">
            <Controller
              name="options"
              control={control}
              render={({ field }) => (
                <JobScreeningOptionsField
                  options={field.value ?? []}
                  idealAnswers={idealAnswers ?? []}
                  onOptionsChange={field.onChange}
                  onIdealAnswersChange={(answers) =>
                    setValue("idealAnswers", answers, { shouldDirty: true })
                  }
                  error={
                    errors.options?.message ?? errors.idealAnswers?.message
                  }
                  optionErrors={(field.value ?? []).map(
                    (_, index) => errors.options?.[index]?.message,
                  )}
                />
              )}
            />
          </PostJobField>
        </PostJobField>
      )}
    </div>
  );
}
