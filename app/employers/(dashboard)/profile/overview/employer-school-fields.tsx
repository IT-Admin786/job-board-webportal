"use client";

import { useId } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { InputWithLabel, SelectWithLabel } from "@/components/common";

import { SCHOOL_SECTOR_OPTIONS, SCHOOL_TYPE_OPTIONS } from "@/lib/constants";
import type { EmployerSchoolFormValues } from "@/lib/schemas";
import { SchoolSectorEnum, SchoolTypeEnum } from "@/lib/types";
import { isEnumValue } from "@/lib/utils";
import {
  onlyPositiveInteger,
  onlyPositiveIntegerPaste,
} from "@/lib/utils/validation";

export function EmployerSchoolFields() {
  const {
    control,
    formState: { isSubmitting },
  } = useFormContext<EmployerSchoolFormValues>();
  const sectorId = useId();
  const typeId = useId();

  return (
    <div className="flex flex-col gap-4">
      <Controller
        control={control}
        name="sector"
        render={({ field, fieldState }) => (
          <SelectWithLabel
            ref={field.ref}
            label="Sector"
            required
            labelProps={{ htmlFor: sectorId }}
            comboInputProps={{ id: sectorId }}
            placeholder="Select a sector"
            error={fieldState.error?.message}
            comboboxProps={{
              items: SCHOOL_SECTOR_OPTIONS,
              value:
                SCHOOL_SECTOR_OPTIONS.find(
                  ({ value }) => value === field.value,
                ) ?? null,
              onValueChange: (option) =>
                field.onChange(
                  isEnumValue(SchoolSectorEnum, option?.value)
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
        name="type"
        render={({ field, fieldState }) => (
          <SelectWithLabel
            ref={field.ref}
            label="Type"
            required
            labelProps={{ htmlFor: typeId }}
            comboInputProps={{ id: typeId }}
            placeholder="Select a school type"
            error={fieldState.error?.message}
            comboboxProps={{
              items: SCHOOL_TYPE_OPTIONS,
              value:
                SCHOOL_TYPE_OPTIONS.find(
                  ({ value }) => value === field.value,
                ) ?? null,
              onValueChange: (option) =>
                field.onChange(
                  isEnumValue(SchoolTypeEnum, option?.value)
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
        name="studentCount"
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Student Count"
            required
            error={fieldState.error?.message}
            inputProps={{
              ...field,
              value: field.value ?? "",
              onChange: (event) =>
                field.onChange(
                  event.target.value === "" ? null : Number(event.target.value),
                ),
              inputMode: "numeric",
              placeholder: "450",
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
        name="website"
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Website"
            required
            error={fieldState.error?.message}
            inputProps={{
              ...field,
              type: "url",
              autoComplete: "url",
              placeholder: "www.your-school.org",
              disabled: isSubmitting,
              invalid: fieldState.invalid,
            }}
          />
        )}
      />
    </div>
  );
}
