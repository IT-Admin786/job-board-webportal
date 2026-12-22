"use client";

import { addYears, format, parseISO, subYears } from "date-fns";
import { Controller, useFormContext, useWatch } from "react-hook-form";

import { DatePicker, InputWithLabel } from "@/components/common";
import { Checkbox } from "@/components/ui";

import {
  CANDIDATE_CERTIFICATION_DATE_FIELDS,
  DateFormat,
} from "@/lib/constants";
import type { CandidateCertificationFormValues } from "@/lib/schemas";
import { hasText } from "@/lib/utils";

export function CandidateCertificationFields() {
  const {
    control,
    setValue,
    formState: { isSubmitting },
  } = useFormContext<CandidateCertificationFormValues>();
  const doesNotExpire = useWatch({ control, name: "doesNotExpire" });
  const today = new Date();

  return (
    <div className="@container">
      <div className="grid gap-4 @lg:grid-cols-2">
        <Controller
          control={control}
          name="certificationArea"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Certification Area"
              required
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                placeholder: "Special Education",
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="certificateId"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Certificate ID"
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                placeholder: "CERT-12345",
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        {CANDIDATE_CERTIFICATION_DATE_FIELDS.map(({ name, label }) => {
          const isExpiration = name === "expirationDate";

          return (
            <Controller
              key={name}
              control={control}
              name={name}
              render={({ field, fieldState }) => (
                <DatePicker
                  ref={field.ref}
                  label={label}
                  required={isExpiration && !doesNotExpire}
                  fieldClassName="mx-0"
                  error={fieldState.error?.message}
                  disabled={isSubmitting || (isExpiration && doesNotExpire)}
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
                  maxDate={isExpiration ? undefined : today}
                  startMonth={subYears(today, 60)}
                  endMonth={addYears(today, isExpiration ? 20 : 0)}
                />
              )}
            />
          );
        })}

        <Controller
          control={control}
          name="doesNotExpire"
          render={({ field: { value, onChange, ...field } }) => (
            <Checkbox
              {...field}
              label="Does not expire"
              aria-label="Does not expire"
              checked={value}
              disabled={isSubmitting}
              className="@lg:col-span-2"
              onChange={(event) => {
                const isChecked = event.target.checked;
                onChange(isChecked);
                if (isChecked) {
                  setValue("expirationDate", "", {
                    shouldDirty: true,
                    shouldValidate: true,
                  });
                }
              }}
            />
          )}
        />
      </div>
    </div>
  );
}
