"use client";

import { Controller, useFormContext } from "react-hook-form";

import { InputWithLabel, TextareaWithLabel } from "@/components/common";

import type { AboutFormValues } from "@/lib/schemas";

export function CandidateAboutFields() {
  const {
    control,
    formState: { isSubmitting },
  } = useFormContext<AboutFormValues>();

  return (
    <div className="@container">
      <div className="grid gap-4 @lg:grid-cols-2">
        <Controller
          control={control}
          name="firstName"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="First Name"
              required
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                autoComplete: "given-name",
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="lastName"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Last Name"
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                autoComplete: "family-name",
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="bio"
          render={({ field, fieldState }) => (
            <TextareaWithLabel
              label="Bio"
              containerClassName="@lg:col-span-2"
              error={fieldState.error?.message}
              textareaProps={{
                ...field,
                placeholder: "Tell employers a little about yourself",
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
