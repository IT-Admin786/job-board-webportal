"use client";

import { Controller, useFormContext, useWatch } from "react-hook-form";

import { LocationSearchSelect } from "@/components/common";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Skeleton,
} from "@/components/ui";

import { jobAddressDefaultValues, JobDetails } from "@/lib/schemas";
import { LocationSelectOption } from "@/lib/types";
import { getJobAddressFromLocation, getJobAddressLabel } from "@/lib/utils";

interface JobAddressFieldsProps {
  schoolName?: string;
  isLoading: boolean;
}

export function JobAddressFields({
  schoolName,
  isLoading,
}: JobAddressFieldsProps) {
  const { control, setValue } = useFormContext<JobDetails>();
  const isSchoolAddress = useWatch({ control, name: "isSchoolAddress" });

  const changeLocation = (option: LocationSelectOption | null) => {
    setValue(
      "address",
      option ? getJobAddressFromLocation(option) : jobAddressDefaultValues,
      { shouldValidate: true },
    );
  };

  if (isLoading) {
    return (
      <Field aria-busy="true">
        <FieldLabel>Job Location</FieldLabel>
        <Skeleton className="h-control-md w-full" />
      </Field>
    );
  }

  return (
    <Controller
      name="address"
      control={control}
      render={({ field, fieldState }) => {
        const label = getJobAddressLabel(field.value);
        const location: LocationSelectOption | null = label
          ? { value: label, label }
          : null;

        return (
          <Field>
            <FieldLabel required={!isSchoolAddress}>Job Location</FieldLabel>
            <FieldDescription>
              {isSchoolAddress
                ? `The job is posted at the address of ${schoolName ?? "your school"}. Change it on your school profile.`
                : "Search for the address where the job is based."}
            </FieldDescription>
            <LocationSearchSelect
              aria-label="Job location"
              placeholder="Street, city or ZIP code"
              disabled={isSchoolAddress}
              comboInputProps={{ ref: field.ref }}
              value={location}
              onValueChange={changeLocation}
            />
            {fieldState.error && (
              <FieldError>{fieldState.error.message}</FieldError>
            )}
          </Field>
        );
      }}
    />
  );
}
