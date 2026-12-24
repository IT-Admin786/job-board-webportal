"use client";

import { Controller, useFormContext } from "react-hook-form";

import { TextareaWithLabel } from "@/components/common";

import type { AboutFormValues } from "@/lib/schemas";

interface ProfileAboutFieldsProps {
  bioPlaceholder: string;
}

export function ProfileAboutFields({
  bioPlaceholder,
}: ProfileAboutFieldsProps) {
  const { control } = useFormContext<AboutFormValues>();

  return (
    <Controller
      control={control}
      name="bio"
      render={({ field, fieldState }) => (
        <TextareaWithLabel
          label="Bio"
          labelProps={{ className: "sr-only" }}
          error={fieldState.error?.message}
          textareaProps={{
            ...field,
            placeholder: bioPlaceholder,
            invalid: fieldState.invalid,
          }}
        />
      )}
    />
  );
}
