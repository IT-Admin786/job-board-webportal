"use client";

import { addYears, format, parseISO, subYears } from "date-fns";
import { useId } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";

import {
  DatePicker,
  InputWithLabel,
  SelectWithLabel,
} from "@/components/common";
import { Checkbox } from "@/components/ui";

import { DateFormat } from "@/lib/constants";
import {
  EDUCATION_INSTITUTION_LABELS,
  EDUCATION_LEVEL_OPTIONS,
  PURSUABLE_EDUCATION_LEVELS,
} from "@/lib/constants/job-applications";
import type { CandidateEducationFormValues } from "@/lib/schemas";
import { EducationLevel } from "@/lib/types/job-application";
import { hasText, isEnumValue } from "@/lib/utils";
import { onlyPositiveFloat } from "@/lib/utils/validation";

export function CandidateEducationFields() {
  const {
    control,
    setValue,
    formState: { isSubmitting },
  } = useFormContext<CandidateEducationFormValues>();
  const [educationLevel, isCurrentlyPersuing] = useWatch({
    control,
    name: ["educationLevel", "isCurrentlyPersuing"],
  });
  const canPursue = PURSUABLE_EDUCATION_LEVELS.includes(educationLevel);
  const educationLevelId = useId();
  const today = new Date();

  return (
    <div className="@container">
      <div className="grid gap-4 @lg:grid-cols-2">
        <Controller
          control={control}
          name="educationLevel"
          render={({ field, fieldState }) => (
            <SelectWithLabel
              ref={field.ref}
              label="Education Level"
              labelProps={{ htmlFor: educationLevelId }}
              comboInputProps={{ id: educationLevelId }}
              required
              placeholder="Select a level"
              error={fieldState.error?.message}
              comboboxProps={{
                items: EDUCATION_LEVEL_OPTIONS,
                value:
                  EDUCATION_LEVEL_OPTIONS.find(
                    ({ value }) => value === field.value,
                  ) ?? null,
                onValueChange: (option) => {
                  if (!isEnumValue(EducationLevel, option?.value)) {
                    return;
                  }

                  field.onChange(option.value);
                  if (!PURSUABLE_EDUCATION_LEVELS.includes(option.value)) {
                    setValue("isCurrentlyPersuing", false, {
                      shouldDirty: true,
                    });
                  }
                },
                disabled: isSubmitting,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="nameOfSchool"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label={EDUCATION_INSTITUTION_LABELS[educationLevel]}
              required
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="degree"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Degree"
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                placeholder: "Bachelor of Science",
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="gpa"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="GPA"
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                inputMode: "decimal",
                placeholder: "3.75",
                onKeyDown: onlyPositiveFloat,
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="state"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="State"
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="graduationDate"
          render={({ field, fieldState }) => (
            <DatePicker
              ref={field.ref}
              label="Graduation Date"
              required={!(canPursue && isCurrentlyPersuing)}
              fieldClassName="mx-0"
              error={fieldState.error?.message}
              disabled={isSubmitting || (canPursue && isCurrentlyPersuing)}
              selected={
                hasText(field.value) ? parseISO(field.value) : undefined
              }
              onSelect={(date) =>
                field.onChange(
                  date === undefined
                    ? ""
                    : format(date, DateFormat.DATE_IN_Y_M_D),
                )
              }
              startMonth={subYears(today, 100)}
              endMonth={addYears(today, 10)}
            />
          )}
        />

        {canPursue && (
          <Controller
            control={control}
            name="isCurrentlyPersuing"
            render={({ field: { value, onChange, ...field } }) => (
              <Checkbox
                {...field}
                label="Currently pursuing"
                aria-label="Currently pursuing"
                checked={value}
                disabled={isSubmitting}
                className="@lg:col-span-2"
                onChange={(event) => {
                  const isChecked = event.target.checked;
                  onChange(isChecked);
                  if (isChecked) {
                    setValue("graduationDate", "", {
                      shouldDirty: true,
                      shouldValidate: true,
                    });
                  }
                }}
              />
            )}
          />
        )}
      </div>
    </div>
  );
}
