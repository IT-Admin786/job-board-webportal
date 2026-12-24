"use client";

import { Controller, useFormContext } from "react-hook-form";

import { InputWithLabel } from "@/components/common";

import type { EmployerBasicInformationFormValues } from "@/lib/schemas";
import {
  onlyPositiveInteger,
  onlyPositiveIntegerPaste,
} from "@/lib/utils/validation";

interface EmployerBasicInformationFieldsProps {
  isMobileRequired: boolean;
}

export function EmployerBasicInformationFields({
  isMobileRequired,
}: EmployerBasicInformationFieldsProps) {
  const {
    control,
    formState: { isSubmitting },
  } = useFormContext<EmployerBasicInformationFormValues>();

  return (
    <div className="@container">
      <div className="grid gap-4 @lg:grid-cols-2">
        <Controller
          control={control}
          name="jobTitle"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Role / Title"
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                autoComplete: "organization-title",
                placeholder: "Director of Talent Acquisition",
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="department"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Department"
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                placeholder: "Human Resources",
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="mobile"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Phone Number"
              required={isMobileRequired}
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
      </div>
    </div>
  );
}
