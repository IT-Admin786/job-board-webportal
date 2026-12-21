"use client";

import { useId } from "react";

import { InputWithLabel, SelectWithLabel } from "@/components/common";

import {
  ANY_FILTER_OPTION,
  APPLICANT_FILTER_KEYS,
  CUSTOM_DATE_RANGE_OPTION,
} from "@/lib/constants";
import {
  ApplicantFilterDraft,
  ApplicantFilterField,
  ApplicantFilterFieldKindEnum,
  ApplicantFilterOptionCounts,
  SelectOption,
} from "@/lib/types";
import {
  cn,
  getExperienceFilter,
  getExperienceRangeLabel,
  getOptionWithCount,
} from "@/lib/utils";
import { ApplicantRangeFilter } from "./applicant-range-filter";

interface ApplicantFilterFieldInputProps {
  field: ApplicantFilterField;
  draft: ApplicantFilterDraft;
  /** Offers "Custom range" for a date range from the URL that no preset matches. */
  hasCustomRange: boolean;
  /** The location dropdown's options, loaded from the API. */
  locationOptions: SelectOption[];
  isLocationsLoading: boolean;
  isLocationsError: boolean;
  optionCounts: ApplicantFilterOptionCounts;
  isCountsLoading: boolean;
  onChange: <Key extends keyof ApplicantFilterDraft>(
    key: Key,
    value: ApplicantFilterDraft[Key],
  ) => void;
}

export function ApplicantFilterFieldInput({
  field,
  draft,
  hasCustomRange,
  locationOptions,
  isLocationsLoading,
  isLocationsError,
  optionCounts,
  isCountsLoading,
  onChange,
}: ApplicantFilterFieldInputProps) {
  const selectId = useId();

  if (field.kind === ApplicantFilterFieldKindEnum.RANGE) {
    const rangeKey = field.key;

    return (
      <ApplicantRangeFilter
        field={field}
        value={draft[rangeKey]}
        formatValue={(range) =>
          getExperienceRangeLabel(getExperienceFilter(range))
        }
        onValueCommit={(range) => onChange(rangeKey, range)}
      />
    );
  }

  if (field.kind === ApplicantFilterFieldKindEnum.TEXT) {
    const textKey = field.key;

    return (
      <InputWithLabel
        label={field.label}
        description={field.helperText}
        containerClassName="sm:col-span-2"
        inputProps={{
          type: "text",
          value: draft[textKey],
          placeholder: field.placeholder,
          onChange: (event) => onChange(textKey, event.target.value),
        }}
      />
    );
  }

  const selectKey = field.key;
  const isLocation = selectKey === APPLICANT_FILTER_KEYS.LOCATION;
  /** Options wait for their counts, so options and counts appear together. */
  const isLoading = (isLocation && isLocationsLoading) || isCountsLoading;
  const options = [
    ...(selectKey === APPLICANT_FILTER_KEYS.APPLIED_WITHIN && hasCustomRange
      ? [CUSTOM_DATE_RANGE_OPTION]
      : []),
    ...(isLocation ? locationOptions : field.options).map((option) =>
      getOptionWithCount(option, optionCounts[selectKey]),
    ),
  ];
  /** "Any" is no selection: the placeholder shows it, and clearing returns to it. */
  const selectedOption =
    options.find(({ value }) => String(value) === draft[selectKey]) ?? null;

  return (
    <SelectWithLabel
      label={field.label}
      containerClassName={cn(isLocation && "sm:col-span-2")}
      labelProps={{ htmlFor: selectId }}
      comboboxProps={{
        items: options,
        value: selectedOption,
        onValueChange: (option) =>
          onChange(selectKey, String(option?.value ?? ANY_FILTER_OPTION.value)),
      }}
      comboInputProps={{ id: selectId }}
      isLoading={isLoading}
      loadingText="Loading options…"
      placeholder={ANY_FILTER_OPTION.label}
      error={
        isLocation && isLocationsError
          ? "Locations couldn't be loaded."
          : undefined
      }
    />
  );
}
