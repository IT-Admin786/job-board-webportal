"use client";

import { Controller, useFormContext, useWatch } from "react-hook-form";

import { ChoiceCardGroup, InputWithLabel } from "@/components/common";
import { Checkbox } from "@/components/ui";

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
import {
  onlyPositiveInteger,
  onlyPositiveIntegerPaste,
} from "@/lib/utils/validation";
import { JobScreeningOptionsField } from "./job-screening-options-field";

interface JobScreeningQuestionAnswerFieldsProps {
  isCustom: boolean;
}

const toNumberOrNull = (value: string) => (value === "" ? null : Number(value));

export function JobScreeningQuestionAnswerFields({
  isCustom,
}: JobScreeningQuestionAnswerFieldsProps) {
  const {
    control,
    register,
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
        <Controller
          name="responseType"
          control={control}
          render={({ field, fieldState }) => (
            <ChoiceCardGroup
              ref={field.ref}
              label="How should applicants answer?"
              required
              options={JOB_SCREENING_RESPONSE_TYPE_OPTIONS}
              value={field.value}
              onValueChange={changeResponseType}
              error={fieldState.error?.message}
            />
          )}
        />
      )}

      {responseType === JobScreeningResponseTypeEnum.YES_NO && (
        <Controller
          name="idealAnswer"
          control={control}
          render={({ field, fieldState }) => (
            <ChoiceCardGroup
              ref={field.ref}
              label="Which answer are you hoping for?"
              description="Matching applicants score higher."
              required
              options={JOB_SCREENING_YES_NO_ANSWER_OPTIONS}
              value={field.value as JobScreeningYesNoAnswerEnum | null}
              onValueChange={field.onChange}
              error={fieldState.error?.message}
            />
          )}
        />
      )}

      {responseType === JobScreeningResponseTypeEnum.NUMERIC && (
        <>
          <Controller
            name="isRange"
            control={control}
            render={({ field, fieldState }) => (
              <ChoiceCardGroup
                ref={field.ref}
                label="Which numbers count as a match?"
                description="Matching applicants score higher."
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

          <div className={cn("grid gap-4", isRange && "sm:grid-cols-2")}>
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
                    min: 0,
                    step: 1,
                    onKeyDown: onlyPositiveInteger,
                    onPaste: onlyPositiveIntegerPaste,
                    invalid: fieldState.invalid,
                  }}
                />
              )}
            />

            {isRange && (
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
                      min: 0,
                      step: 1,
                      onKeyDown: onlyPositiveInteger,
                      onPaste: onlyPositiveIntegerPaste,
                      invalid: fieldState.invalid,
                    }}
                  />
                )}
              />
            )}
          </div>
        </>
      )}

      {hasOptions && (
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
              error={errors.options?.message ?? errors.idealAnswers?.message}
              optionErrors={(field.value ?? []).map(
                (_, index) => errors.options?.[index]?.message,
              )}
              getOptionRef={(index) => register(`options.${index}`).ref}
            />
          )}
        />
      )}

      <Controller
        name="isEssential"
        control={control}
        render={({ field }) => (
          <div className="flex flex-col gap-1">
            <Checkbox
              label="This question is a deal breaker"
              aria-describedby="deal-breaker-description"
              checked={field.value}
              onChange={(event) => field.onChange(event.target.checked)}
            />
            <p
              id="deal-breaker-description"
              className="text-body-sm text-muted-foreground"
            >
              Applicants without the ideal answer are filtered out.
            </p>
          </div>
        )}
      />
    </div>
  );
}
