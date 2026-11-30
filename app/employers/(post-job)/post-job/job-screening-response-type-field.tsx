"use client";

import { Controller, useFormContext } from "react-hook-form";

import { ChoiceCardGroup } from "@/components/common";

import {
  JOB_SCREENING_MIN_OPTIONS,
  JOB_SCREENING_RESPONSE_TYPE_OPTIONS,
} from "@/lib/constants";
import { JobScreeningQuestion } from "@/lib/schemas";
import {
  JobScreeningResponseTypeEnum,
  JobScreeningYesNoAnswerEnum,
} from "@/lib/types";
import { isJobScreeningOptionType } from "@/lib/utils";

/** Picks how applicants answer and resets the answer values of the old type. */
export function JobScreeningResponseTypeField() {
  const { control, getValues, setValue } =
    useFormContext<JobScreeningQuestion>();

  const changeResponseType = (
    nextResponseType: JobScreeningResponseTypeEnum,
  ) => {
    const hadOptions = isJobScreeningOptionType(getValues("responseType"));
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
    } else if (!hadOptions) {
      setValue("options", Array(JOB_SCREENING_MIN_OPTIONS).fill(""));
    }
  };

  return (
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
  );
}
