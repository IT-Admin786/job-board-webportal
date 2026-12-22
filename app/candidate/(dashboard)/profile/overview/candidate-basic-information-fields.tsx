"use client";

import { format, parseISO, subYears } from "date-fns";
import { useId } from "react";
import { Controller, useFormContext } from "react-hook-form";

import {
  DatePicker,
  InputWithLabel,
  SelectWithLabel,
} from "@/components/common";
import { RadioGroup } from "@/components/ui";

import {
  CANDIDATE_PREFERRED_CONTACT_METHOD_OPTIONS,
  DateFormat,
  getGenderOptions,
} from "@/lib/constants";
import type { BasicInformationFormValues } from "@/lib/schemas";
import { GenderEnum, PreferredContactMethodEnum } from "@/lib/types";
import { hasText, isEnumValue } from "@/lib/utils";
import {
  onlyPositiveInteger,
  onlyPositiveIntegerPaste,
} from "@/lib/utils/validation";

export function CandidateBasicInformationFields() {
  const {
    control,
    formState: { isSubmitting },
  } = useFormContext<BasicInformationFormValues>();
  const genderOptions = getGenderOptions();
  const genderId = useId();
  const today = new Date();

  return (
    <div className="@container">
      <div className="grid gap-4 @lg:grid-cols-2">
        <Controller
          control={control}
          name="gender"
          render={({ field, fieldState }) => (
            <SelectWithLabel
              ref={field.ref}
              label="Gender"
              labelProps={{ htmlFor: genderId }}
              comboInputProps={{ id: genderId }}
              placeholder="Select a gender"
              error={fieldState.error?.message}
              comboboxProps={{
                items: genderOptions,
                value:
                  genderOptions.find(({ value }) => value === field.value) ??
                  null,
                onValueChange: (option) =>
                  field.onChange(
                    isEnumValue(GenderEnum, option?.value)
                      ? option.value
                      : null,
                  ),
                disabled: isSubmitting,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="dob"
          render={({ field, fieldState }) => (
            <DatePicker
              ref={field.ref}
              label="Date of Birth"
              fieldClassName="mx-0"
              error={fieldState.error?.message}
              disabled={isSubmitting}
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
              startMonth={subYears(today, 100)}
              endMonth={today}
            />
          )}
        />

        <Controller
          control={control}
          name="mobile"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Phone Number"
              required
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                type: "tel",
                inputMode: "numeric",
                autoComplete: "tel-national",
                onKeyDown: onlyPositiveInteger,
                onPaste: onlyPositiveIntegerPaste,
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="linkedinUrl"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="LinkedIn URL"
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                type: "url",
                placeholder: "https://www.linkedin.com/in/your-name",
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="preferredContactMethod"
          render={({ field }) => (
            <RadioGroup
              name={field.name}
              legend="Preferred Contact Method"
              orientation="horizontal"
              className="@lg:col-span-2"
              options={CANDIDATE_PREFERRED_CONTACT_METHOD_OPTIONS}
              value={field.value ?? ""}
              disabled={isSubmitting}
              onValueChange={(value) =>
                field.onChange(
                  isEnumValue(PreferredContactMethodEnum, value) ? value : null,
                )
              }
            />
          )}
        />

        <Controller
          control={control}
          name="city"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="City"
              required
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                autoComplete: "address-level2",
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
              required
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                autoComplete: "address-level1",
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="zipCode"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="ZIP Code"
              required
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                autoComplete: "postal-code",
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
