"use client";

import { useId } from "react";

import { Slider } from "@/components/ui";

import { FILTER_NOT_AVAILABLE_MESSAGE } from "@/lib/constants";
import { ApplicantFilterField } from "@/lib/types";

interface ApplicantRangeFilterProps {
  field: ApplicantFilterField;
}

export function ApplicantRangeFilter({ field }: ApplicantRangeFilterProps) {
  const labelId = useId();
  const noteId = useId();
  const [min, max] = field.bounds ?? [0, 100];

  return (
    <div role="group" aria-labelledby={labelId} className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p id={labelId} className="text-body-sm font-medium text-foreground">
            {field.label}
          </p>
          <p className="text-body-md font-semibold text-foreground">Any</p>
        </div>
        {field.boundsLabel && (
          <p className="text-caption whitespace-nowrap text-muted-foreground">
            {field.boundsLabel}
          </p>
        )}
      </div>
      <Slider
        min={min}
        max={max}
        value={[min, max]}
        disabled
        aria-describedby={noteId}
        className="py-3"
      />
      <p id={noteId} className="text-body-sm text-muted-foreground">
        {FILTER_NOT_AVAILABLE_MESSAGE}
      </p>
      {field.helperText && (
        <p className="text-caption text-muted-foreground">{field.helperText}</p>
      )}
    </div>
  );
}
