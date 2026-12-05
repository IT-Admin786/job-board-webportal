"use client";

import { addDays, startOfToday } from "date-fns";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

import {
  ChoiceCardGroup,
  ConfirmModal,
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

import { getJobProfilesClient } from "@/lib/api";
import { DateFormat, JOB_LOCATION_TYPE_OPTIONS } from "@/lib/constants";
import { ApiEmployerSchool, ApiJobProfile, JobDetails } from "@/lib/schemas";
import { SelectOption } from "@/lib/types";
import { safeDateFormat, safeDateParse } from "@/lib/utils";
import { useApiSelect } from "@/hooks";
import { JobAddressFields } from "./job-address-fields";
import { PostJobStepHeader } from "./post-job-step-header";

interface JobDetailsStepProps {
  profileOption: SelectOption | null;
  onProfileChange: (option: SelectOption | null) => void;
  isTitleSameAsProfile: boolean;
  onTitleSameAsProfileChange: (isSame: boolean) => void;
  /** The job takes its category from the profile, so only its label is kept. */
  onCategoryLabelChange: (label: string | null) => void;
  school: ApiEmployerSchool | null;
  pickedSchool: ApiEmployerSchool | null;
  onPickSchool: (school: ApiEmployerSchool | null) => void;
  addedSchools: ApiEmployerSchool[];
  onAddSchool: (school: ApiEmployerSchool) => void;
  isSchoolLoading: boolean;
  hasScreeningQuestions: boolean;
  /** Resolves to true once every screening question is deleted. */
  onClearScreeningQuestions: () => Promise<boolean>;
}

const toProfileOption = (profile: ApiJobProfile): SelectOption => ({
  label: profile.name,
  value: profile.jobProfileId,
});

export function JobDetailsStep({
  profileOption,
  onProfileChange,
  isTitleSameAsProfile,
  onTitleSameAsProfileChange,
  onCategoryLabelChange,
  school,
  pickedSchool,
  onPickSchool,
  addedSchools,
  onAddSchool,
  isSchoolLoading,
  hasScreeningQuestions,
  onClearScreeningQuestions,
}: JobDetailsStepProps) {
  const { control, setValue } = useFormContext<JobDetails>();
  /** Profile picked while screening questions exist, awaiting confirmation. */
  const [pendingProfileOption, setPendingProfileOption] =
    useState<SelectOption | null>(null);
  const [isClearingQuestions, setIsClearingQuestions] = useState(false);

  const {
    data: profiles,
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

  /**
   * Keeps the chosen profile's category label, and its name as the title
   * while the title is set to match the profile.
   */
  const fillFromProfile = (option: SelectOption | null) => {
    const profile = profiles?.find(
      (item) => item.jobProfileId === option?.value,
    );

    onCategoryLabelChange(profile?.category?.name ?? null);

    if (profile && isTitleSameAsProfile) {
      setValue("title", profile.name, { shouldValidate: true });
    }
  };

  const changeProfile = (option: SelectOption | null) => {
    setValue("jobProfileId", option?.value.toString() ?? "", {
      shouldDirty: true,
      shouldValidate: true,
    });
    fillFromProfile(option);
    setSelectedProfileOption(option);
    onProfileChange(option);
  };

  const confirmProfileChange = async () => {
    if (!pendingProfileOption) return;

    setIsClearingQuestions(true);
    const isCleared = await onClearScreeningQuestions();
    setIsClearingQuestions(false);

    if (!isCleared) return;

    changeProfile(pendingProfileOption);
    setPendingProfileOption(null);
  };

  /** Turning it back on resets the title to the profile's name. */
  const changeTitleSameAsProfile = (isSame: boolean) => {
    onTitleSameAsProfileChange(isSame);

    if (isSame) {
      setValue("title", selectedProfileOption?.label ?? "", {
        shouldValidate: Boolean(selectedProfileOption),
      });
    }
  };

  return (
    <>
      <PostJobStepHeader
        title="Job Details"
        description="Start with the basic details of the position."
      />

      <Controller
        name="jobProfileId"
        control={control}
        render={({ field, fieldState }) => (
          <SelectWithLabel
            ref={field.ref}
            label="Job Profile"
            description="The type of role you're hiring for. It sets the job category and the description templates we suggest."
            required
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
                if (!option || option.value === field.value) return;

                if (hasScreeningQuestions) {
                  setPendingProfileOption(option);
                  return;
                }

                changeProfile(option);
              },
            }}
            comboboxListProps={{
              onScroll: onProfileListScroll,
              className: "max-h-60",
            }}
            comboInputProps={{ showClear: false }}
          />
        )}
      />

      <Controller
        name="title"
        control={control}
        render={({ field, fieldState }) => (
          <div className="flex flex-col gap-1">
            <InputWithLabel
              label="Job Title"
              description={
                isTitleSameAsProfile
                  ? "The name candidates see on your posting and in search results. It matches the job profile; untick below to write your own."
                  : "The name candidates see on your posting and in search results. Keep it clear and specific, e.g. add the grade level or subject."
              }
              required
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                placeholder: "e.g. Special Education Teacher",
                autoComplete: "off",
                readOnly: isTitleSameAsProfile,
                invalid: fieldState.invalid,
              }}
            />
            <Checkbox
              label="Same as job profile"
              checked={isTitleSameAsProfile}
              onChange={(event) =>
                changeTitleSameAsProfile(event.target.checked)
              }
            />
          </div>
        )}
      />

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

      <Controller
        name="locationType"
        control={control}
        render={({ field, fieldState }) => (
          <ChoiceCardGroup
            ref={field.ref}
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

      <JobAddressFields
        school={school}
        pickedSchool={pickedSchool}
        onPickSchool={onPickSchool}
        addedSchools={addedSchools}
        onAddSchool={onAddSchool}
        isLoading={isSchoolLoading}
      />

      <Controller
        name="expiresAt"
        control={control}
        render={({ field, fieldState }) => (
          <DatePicker
            ref={field.ref}
            label="Application Deadline"
            placeholder="Pick a date"
            required
            fieldClassName="mx-0"
            minDate={addDays(startOfToday(), 1)}
            selected={
              safeDateParse(field.value, DateFormat.DATE_IN_Y_M_D) ?? undefined
            }
            onSelect={(date) =>
              field.onChange(safeDateFormat(date, DateFormat.DATE_IN_Y_M_D, ""))
            }
            error={fieldState.error?.message}
          />
        )}
      />

      <ConfirmModal
        isOpen={Boolean(pendingProfileOption)}
        onClose={() => setPendingProfileOption(null)}
        title="Change job profile?"
        description="All screening questions on this job will be removed. The new job profile's questions are added when you reach the Screening Questions step."
        variant="destructive"
        confirmLabel="Change Profile"
        isLoading={isClearingQuestions}
        onConfirm={confirmProfileChange}
      />
    </>
  );
}
