"use client";

import { format, parseISO, subYears } from "date-fns";
import { Controller, useFormContext, useWatch } from "react-hook-form";

import {
  DatePicker,
  InputWithLabel,
  TextareaWithLabel,
} from "@/components/common";
import { Checkbox } from "@/components/ui";

import {
  CANDIDATE_EXPERIENCE_DATE_FIELDS,
  CANDIDATE_EXPERIENCE_TEXT_FIELDS,
  DateFormat,
} from "@/lib/constants";
import type { CandidateExperienceFormValues } from "@/lib/schemas";
import { hasText } from "@/lib/utils";

export function CandidateExperienceFields() {
  const {
    control,
    setValue,
    formState: { isSubmitting },
  } = useFormContext<CandidateExperienceFormValues>();
  const currentlyWorking = useWatch({ control, name: "currentlyWorking" });
  const today = new Date();

  return (
    <div className="@container">
      <div className="grid gap-4 @lg:grid-cols-2">
        {CANDIDATE_EXPERIENCE_TEXT_FIELDS.map(
          ({ name, label, placeholder, required }) => (
            <Controller
              key={name}
              control={control}
              name={name}
              render={({ field, fieldState }) => (
                <InputWithLabel
                  label={label}
                  required={required}
                  error={fieldState.error?.message}
                  inputProps={{
                    ...field,
                    placeholder,
                    disabled: isSubmitting,
                    invalid: fieldState.invalid,
                  }}
                />
              )}
            />
          ),
        )}

        {CANDIDATE_EXPERIENCE_DATE_FIELDS.map(({ name, label }) => {
          const isEndDate = name === "toDate";

          return (
            <Controller
              key={name}
              control={control}
              name={name}
              render={({ field, fieldState }) => (
                <DatePicker
                  ref={field.ref}
                  label={label}
                  required={!isEndDate || !currentlyWorking}
                  fieldClassName="mx-0"
                  error={fieldState.error?.message}
                  disabled={isSubmitting || (isEndDate && currentlyWorking)}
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
                  maxDate={today}
                  startMonth={subYears(today, 60)}
                  endMonth={today}
                />
              )}
            />
          );
        })}

        <Controller
          control={control}
          name="currentlyWorking"
          render={({ field: { value, onChange, ...field } }) => (
            <Checkbox
              {...field}
              label="I currently work here"
              aria-label="I currently work here"
              checked={value}
              disabled={isSubmitting}
              className="@lg:col-span-2"
              onChange={(event) => {
                const isChecked = event.target.checked;
                onChange(isChecked);
                if (isChecked) {
                  setValue("toDate", "", {
                    shouldDirty: true,
                    shouldValidate: true,
                  });
                }
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="description"
          render={({ field, fieldState }) => (
            <TextareaWithLabel
              label="Description"
              containerClassName="@lg:col-span-2"
              error={fieldState.error?.message}
              textareaProps={{
                ...field,
                placeholder: "What you did in this role",
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />
      </div>
    </div>
  );
}
