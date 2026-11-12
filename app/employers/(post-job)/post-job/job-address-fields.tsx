"use client";

import { Controller, useFormContext, useWatch } from "react-hook-form";

import { ChoiceCardGroup, LocationSearchSelect } from "@/components/common";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Skeleton,
} from "@/components/ui";

import {
  ApiEmployerSchool,
  jobAddressDefaultValues,
  JobDetails,
} from "@/lib/schemas";
import {
  ChoiceCardOption,
  JobLocationSourceEnum,
  LocationSelectOption,
} from "@/lib/types";
import {
  getJobAddressFromLocation,
  getJobAddressFromSchool,
  getJobAddressLabel,
} from "@/lib/utils";
import { JobSchoolSelect } from "./job-school-select";

interface JobAddressFieldsProps {
  /** The employer's own school; null when they aren't linked to one. */
  school: ApiEmployerSchool | null;
  pickedSchool: ApiEmployerSchool | null;
  onPickSchool: (school: ApiEmployerSchool | null) => void;
  addedSchools: ApiEmployerSchool[];
  onAddSchool: (school: ApiEmployerSchool) => void;
  isLoading: boolean;
}

const getSchoolAddressLabel = (school: ApiEmployerSchool | null) =>
  school?.address
    ? getJobAddressLabel(getJobAddressFromSchool(school.address))
    : "";

/**
 * The job is either at a school's address or at a custom one the employer
 * searches for. An employer with a school posts at it; one without picks any
 * school. When the employer's own school has no address, only the search is
 * shown. The custom address is kept while a school is chosen, so switching
 * back restores it.
 */
export function JobAddressFields({
  school,
  pickedSchool,
  onPickSchool,
  addedSchools,
  onAddSchool,
  isLoading,
}: JobAddressFieldsProps) {
  const { control, setValue, clearErrors } = useFormContext<JobDetails>();
  const isSchoolAddress = useWatch({ control, name: "isSchoolAddress" });

  const changeLocation = (option: LocationSelectOption | null) => {
    setValue(
      "address",
      option ? getJobAddressFromLocation(option) : jobAddressDefaultValues,
      { shouldValidate: true },
    );
  };

  const changeLocationSource = (source: JobLocationSourceEnum) => {
    const isSchool = source === JobLocationSourceEnum.SCHOOL;

    setValue("isSchoolAddress", isSchool);
    clearErrors(isSchool ? "address" : "schoolId");
  };

  if (isLoading) {
    return (
      <Field aria-busy="true">
        <FieldLabel>Job Location</FieldLabel>
        <Skeleton className="h-control-md w-full" />
      </Field>
    );
  }

  const canUseSchool = !school || Boolean(school.address);
  const pickedSchoolAddressLabel = getSchoolAddressLabel(pickedSchool);

  const locationSourceOptions: ChoiceCardOption<JobLocationSourceEnum>[] = [
    school
      ? {
          value: JobLocationSourceEnum.SCHOOL,
          label: school.name,
          description: getSchoolAddressLabel(school),
        }
      : {
          value: JobLocationSourceEnum.SCHOOL,
          label: "A school",
          description: "Pick the school where the job is based.",
        },
    {
      value: JobLocationSourceEnum.CUSTOM,
      label: "Another location",
      description: "Search for a different address.",
    },
  ];

  const addressField = (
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
            {!canUseSchool && (
              <>
                <FieldLabel required>Job Location</FieldLabel>
                <FieldDescription>
                  Search for the address where the job is based.
                </FieldDescription>
              </>
            )}
            <LocationSearchSelect
              aria-label="Job location"
              placeholder="Street, city or ZIP code"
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

  if (!canUseSchool) return addressField;

  return (
    <div className="flex flex-col gap-3">
      <ChoiceCardGroup
        label="Job Location"
        required
        options={locationSourceOptions}
        value={
          isSchoolAddress
            ? JobLocationSourceEnum.SCHOOL
            : JobLocationSourceEnum.CUSTOM
        }
        onValueChange={changeLocationSource}
      />
      {isSchoolAddress && !school && (
        <div className="flex flex-col gap-1">
          <JobSchoolSelect
            pickedSchool={pickedSchool}
            onPickSchool={onPickSchool}
            addedSchools={addedSchools}
            onAddSchool={onAddSchool}
          />
          {pickedSchoolAddressLabel && (
            <FieldDescription>
              The job is posted at {pickedSchoolAddressLabel}.
            </FieldDescription>
          )}
        </div>
      )}
      {!isSchoolAddress && addressField}
    </div>
  );
}
