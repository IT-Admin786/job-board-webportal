"use client";

import { addDays, startOfToday } from "date-fns";
import { Minus, Plus } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";

import {
  ChoiceCardGroup,
  DatePicker,
  InputWithLabel,
  SelectWithLabel,
} from "@/components/common";
import {
  Button,
  Checkbox,
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui";

import { getJobCategoriesClient, getJobProfilesClient } from "@/lib/api";
import { DateFormat, JOB_LOCATION_TYPE_OPTIONS } from "@/lib/constants";
import { ApiJobCategory, ApiJobProfile, JobDetails } from "@/lib/schemas";
import { SelectOption } from "@/lib/types";
import { safeDateFormat, safeDateParse } from "@/lib/utils";
import { useApiSelect } from "@/hooks";
import { JobAddressFields } from "./job-address-fields";
import { PostJobField } from "./post-job-field";
import { PostJobStepHeader } from "./post-job-step-header";

interface JobDetailsStepProps {
  profileOption: SelectOption | null;
  onProfileChange: (option: SelectOption | null) => void;
  categoryOption: SelectOption | null;
  onCategoryChange: (option: SelectOption | null) => void;
  schoolName?: string;
  isSchoolLoading: boolean;
}

const toProfileOption = (profile: ApiJobProfile): SelectOption => ({
  label: profile.name,
  value: profile.jobProfileId,
});

const toCategoryOption = (category: ApiJobCategory): SelectOption => ({
  label: category.name,
  value: category.jobCategoryId,
});

export function JobDetailsStep({
  profileOption,
  onProfileChange,
  categoryOption,
  onCategoryChange,
  schoolName,
  isSchoolLoading,
}: JobDetailsStepProps) {
  const { control } = useFormContext<JobDetails>();

  const {
    selectOptions: profileOptions,
    selectedOption: selectedProfileOption,
    setSelectedOption: setSelectedProfileOption,
    isLoading: areProfilesLoading,
    setSearch: setProfileSearch,
    onScroll: onProfileListScroll,
  } = useApiSelect<ApiJobProfile>({
    queryKey: ["post-job-profiles"],
    fetchFunction: getJobProfilesClient,
    objectToSelectOption: toProfileOption,
    defaultOption: profileOption,
  });

  const {
    selectOptions: categoryOptions,
    selectedOption: selectedCategoryOption,
    setSelectedOption: setSelectedCategoryOption,
    isLoading: areCategoriesLoading,
    setSearch: setCategorySearch,
    onScroll: onCategoryListScroll,
  } = useApiSelect<ApiJobCategory>({
    queryKey: ["post-job-categories"],
    fetchFunction: getJobCategoriesClient,
    objectToSelectOption: toCategoryOption,
    defaultOption: categoryOption,
  });

  return (
    <>
      <PostJobStepHeader
        title="Job Details"
        description="Start with the basic details of the position."
      />

      <PostJobField name="jobProfileId">
        <Controller
          name="jobProfileId"
          control={control}
          render={({ field, fieldState }) => (
            <SelectWithLabel
              label="Job Profile"
              placeholder="e.g. Special Education Teacher"
              emptyText="No job profiles found"
              loadingText="Loading job profiles..."
              isLoading={areProfilesLoading}
              error={fieldState.error?.message}
              comboboxProps={{
                items: profileOptions,
                filteredItems: profileOptions,
                value: selectedProfileOption ?? null,
                onInputValueChange: setProfileSearch,
                onValueChange: (option) => {
                  field.onChange(option?.value ?? null);
                  setSelectedProfileOption(option);
                  onProfileChange(option);
                },
              }}
              comboboxListProps={{
                onScroll: onProfileListScroll,
                className: "max-h-60",
              }}
              comboInputProps={{ showClear: true }}
            />
          )}
        />
      </PostJobField>

      <PostJobField name="title">
        <Controller
          name="title"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Job Title"
              description="Use a clear, specific title that candidates search for."
              required
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                placeholder: "e.g. Special Education Teacher",
                autoComplete: "off",
                invalid: fieldState.invalid,
              }}
            />
          )}
        />
      </PostJobField>

      <PostJobField name="jobCategoryId">
        <Controller
          name="jobCategoryId"
          control={control}
          render={({ field, fieldState }) => (
            <SelectWithLabel
              label="Category"
              required
              placeholder="e.g. Special Education"
              emptyText="No categories found"
              loadingText="Loading categories..."
              isLoading={areCategoriesLoading}
              error={fieldState.error?.message}
              comboboxProps={{
                items: categoryOptions,
                filteredItems: categoryOptions,
                value: selectedCategoryOption ?? null,
                onInputValueChange: setCategorySearch,
                onValueChange: (option) => {
                  field.onChange(option?.value ?? "");
                  setSelectedCategoryOption(option);
                  onCategoryChange(option);
                },
              }}
              comboboxListProps={{
                onScroll: onCategoryListScroll,
                className: "max-h-60",
              }}
              comboInputProps={{ showClear: false }}
            />
          )}
        />
      </PostJobField>

      <PostJobField name="noOfPositions">
        <Controller
          name="noOfPositions"
          control={control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel required>Number of Openings</FieldLabel>
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Decrease number of openings"
                  disabled={field.value <= 1}
                  onClick={() => field.onChange(Math.max(1, field.value - 1))}
                >
                  <Minus className="size-4" />
                </Button>
                <output
                  aria-live="polite"
                  className="min-w-8 text-center text-heading-sm font-semibold"
                >
                  {field.value}
                </output>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Increase number of openings"
                  onClick={() => field.onChange(field.value + 1)}
                >
                  <Plus className="size-4" />
                </Button>
              </div>
              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </Field>
          )}
        />
      </PostJobField>

      <PostJobField name="locationType">
        <Controller
          name="locationType"
          control={control}
          render={({ field, fieldState }) => (
            <ChoiceCardGroup
              label="Work Model"
              required
              options={JOB_LOCATION_TYPE_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={fieldState.error?.message}
              className="sm:grid-cols-3"
            />
          )}
        />
      </PostJobField>

      <PostJobField name="address">
        <JobAddressFields schoolName={schoolName} isLoading={isSchoolLoading} />
      </PostJobField>

      <PostJobField name="expiresAt">
        <Controller
          name="expiresAt"
          control={control}
          render={({ field, fieldState }) => (
            <DatePicker
              label="Application Deadline"
              placeholder="Pick a date"
              required
              fieldClassName="mx-0"
              minDate={addDays(startOfToday(), 1)}
              selected={
                safeDateParse(field.value, DateFormat.DATE_IN_Y_M_D) ??
                undefined
              }
              onSelect={(date) =>
                field.onChange(
                  safeDateFormat(date, DateFormat.DATE_IN_Y_M_D, ""),
                )
              }
              error={fieldState.error?.message}
            />
          )}
        />
      </PostJobField>

      <Controller
        name="urgentlyNeeded"
        control={control}
        render={({ field }) => (
          <Checkbox
            label="Mark this job as urgently hiring"
            checked={field.value}
            onChange={(event) => field.onChange(event.target.checked)}
          />
        )}
      />
    </>
  );
}
