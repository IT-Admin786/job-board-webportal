"use client";

import { Controller, useFormContext, useWatch } from "react-hook-form";

import { ChoiceCardGroup } from "@/components/common";
import { SwitchInput } from "@/components/common/switch-input/switch-input";
import { Field, FieldError, FieldLabel, Input } from "@/components/ui";

import {
  JOB_SCREENING_MIN_OPTIONS,
  JOB_SCREENING_RESPONSE_TYPE_OPTIONS,
  JOB_SCREENING_YES_NO_ANSWER_OPTIONS,
} from "@/lib/constants";
import { JobScreeningQuestion } from "@/lib/schemas";
import {
  JobScreeningResponseTypeEnum,
  JobScreeningYesNoAnswerEnum,
} from "@/lib/types";
import { cn, isJobScreeningOptionType } from "@/lib/utils";
import {
  onlyPositiveInteger,
  onlyPositiveIntegerPaste,
} from "@/lib/utils/validation";

interface JobScreeningQuestionAnswerFieldsProps {
  isCustom: boolean;
}

const toNumberOrNull = (value: string) => (value === "" ? null : Number(value));

export function JobScreeningQuestionAnswerFields({
  isCustom,
}: JobScreeningQuestionAnswerFieldsProps) {
  const {
    control,
    setValue,
    formState: {
      errors: { minValue: minValueError, maxValue: maxValueError },
    },
  } = useFormContext<JobScreeningQuestion>();

  const minMaxErrorMessage = minValueError?.message || maxValueError?.message;
  const [responseType, isRange] = useWatch({
    control,
    name: ["responseType", "isRange"],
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
    <>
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
              className={cn(hasOptions && "md:grid-cols-1")}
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
        <div className="flex flex-col gap-3">
          <div>
            <Field>
              <FieldLabel>Ideal Answer</FieldLabel>
              <div className="flex justify-start gap-2 items-center">
                {isRange && (
                  <span className="text-muted-foreground text-caption">
                    Between
                  </span>
                )}
                <Controller
                  name="minValue"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Input
                      required={Boolean(isRange)}
                      containerClassName="w-auto"
                      {...field}
                      value={field.value ?? ""}
                      onChange={(event) =>
                        field.onChange(toNumberOrNull(event.target.value))
                      }
                      type="number"
                      placeholder="e.g. 2"
                      autoComplete="off"
                      className="max-w-22"
                      min={0}
                      step={1}
                      onKeyDown={onlyPositiveInteger}
                      onPaste={onlyPositiveIntegerPaste}
                      invalid={fieldState.invalid}
                    />
                  )}
                />

                {isRange && (
                  <span className="text-muted-foreground text-caption">
                    and
                  </span>
                )}

                {isRange && (
                  <Controller
                    name="maxValue"
                    control={control}
                    render={({ field, fieldState }) => (
                      <Input
                        required
                        containerClassName="w-auto"
                        {...field}
                        value={field.value ?? ""}
                        onChange={(event) =>
                          field.onChange(toNumberOrNull(event.target.value))
                        }
                        type="number"
                        placeholder="e.g. 10"
                        autoComplete="off"
                        className="max-w-22"
                        min={0}
                        step={1}
                        onKeyDown={onlyPositiveInteger}
                        onPaste={onlyPositiveIntegerPaste}
                        invalid={fieldState.invalid}
                      />
                    )}
                  />
                )}

                <Controller
                  name="isRange"
                  control={control}
                  render={({ field }) => (
                    <div className="w-full flex flex-col gap-1 items-end">
                      <SwitchInput
                        endLabel="Switch to range"
                        aria-describedby="numeric-range-description"
                        className="w-fit"
                        checked={Boolean(field.value)}
                        onCheckedChange={(checked) => {
                          field.onChange(checked);

                          if (!checked) {
                            setValue("maxValue", null);
                          }
                        }}
                      />
                    </div>
                  )}
                />
              </div>
              {minMaxErrorMessage && (
                <FieldError>{minMaxErrorMessage}</FieldError>
              )}
            </Field>
          </div>
        </div>
      )}
    </>
  );
}
