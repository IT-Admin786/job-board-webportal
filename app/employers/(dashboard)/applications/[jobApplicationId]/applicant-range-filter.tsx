"use client";

import { useId, useState } from "react";

import { Slider } from "@/components/ui";

import { ApplicantRangeFilterField } from "@/lib/types";

interface ApplicantRangeFilterProps {
  field: ApplicantRangeFilterField;
  value: [number, number];
  formatValue: (value: [number, number]) => string;
  /** Called when a drag or key press ends, so every step doesn't refetch. */
  onValueCommit: (value: [number, number]) => void;
}

export function ApplicantRangeFilter({
  field,
  value,
  formatValue,
  onValueCommit,
}: ApplicantRangeFilterProps) {
  const labelId = useId();
  const [min, max] = field.bounds;
  const [dragValue, setDragValue] = useState<[number, number]>();
  const shownValue = dragValue ?? value;
  const toRange = ([from = min, to = max]: number[]): [number, number] => [
    from,
    to,
  ];

  return (
    <div
      role="group"
      aria-labelledby={labelId}
      className="flex flex-col gap-3 sm:col-span-2"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p id={labelId} className="text-body-sm font-medium text-foreground">
            {field.label}
          </p>
          <p className="text-body-md font-semibold text-foreground">
            {formatValue(shownValue)}
          </p>
        </div>
        <p className="text-caption whitespace-nowrap text-muted-foreground">
          {field.boundsLabel}
        </p>
      </div>
      <Slider
        min={min}
        max={max}
        value={shownValue}
        onValueChange={(next) => setDragValue(toRange(next))}
        onValueCommit={(next) => {
          setDragValue(undefined);
          onValueCommit(toRange(next));
        }}
        onLostPointerCapture={() => setDragValue(undefined)}
        className="py-3"
      />
      {field.helperText !== undefined && (
        <p className="text-caption text-muted-foreground">{field.helperText}</p>
      )}
    </div>
  );
}
