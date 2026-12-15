"use client";

import { useId } from "react";

import { CommonSelect, InputWithLabel } from "@/components/common";
import { Label } from "@/components/ui";

import {
  ANY_FILTER_OPTION,
  APPLICANT_FILTER_KEYS,
  CUSTOM_DATE_RANGE_OPTION,
} from "@/lib/constants";
import {
  ApplicantFilterDraft,
  ApplicantFilterField,
  ApplicantFilterFieldKindEnum,
} from "@/lib/types";
import { cn, getExperienceFilter, getExperienceRangeLabel } from "@/lib/utils";
import { ApplicantRangeFilter } from "./applicant-range-filter";

interface ApplicantFilterFieldInputProps {
  field: ApplicantFilterField;
  draft: ApplicantFilterDraft;
  /** Offers "Custom range" for a date range from the URL that no preset matches. */
  hasCustomRange: boolean;
  onChange: <Key extends keyof ApplicantFilterDraft>(
    key: Key,
    value: ApplicantFilterDraft[Key],
  ) => void;
}

export function ApplicantFilterFieldInput({
  field,
  draft,
  hasCustomRange,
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
        containerClassName={cn(
          textKey === APPLICANT_FILTER_KEYS.LOCATION && "sm:col-span-2",
        )}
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
  const options = [
    ANY_FILTER_OPTION,
    ...(selectKey === APPLICANT_FILTER_KEYS.APPLIED_WITHIN && hasCustomRange
      ? [CUSTOM_DATE_RANGE_OPTION]
      : []),
    ...field.options,
  ];

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={selectId}>{field.label}</Label>
      <CommonSelect
        id={selectId}
        options={options}
        value={draft[selectKey]}
        onValueChange={(value) => onChange(selectKey, value)}
        className="w-full"
      />
    </div>
  );
}
