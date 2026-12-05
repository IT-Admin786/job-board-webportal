"use client";

import { KeyboardEvent, useRef } from "react";

import {
  APPLICANT_REVIEW_STAGES,
  APPLICATION_STATUS_LABELS,
} from "@/lib/constants";
import { JobApplicationStatusEnum } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ReviewStageTabsProps {
  value: JobApplicationStatusEnum;
  counts: Partial<Record<JobApplicationStatusEnum, number>>;
  onValueChange: (stage: JobApplicationStatusEnum) => void;
}

const LAST_TAB_INDEX = APPLICANT_REVIEW_STAGES.length - 1;

function getFocusTarget(key: string, index: number) {
  switch (key) {
    case "ArrowRight":
      return index === LAST_TAB_INDEX ? 0 : index + 1;
    case "ArrowLeft":
      return index === 0 ? LAST_TAB_INDEX : index - 1;
    case "Home":
      return 0;
    case "End":
      return LAST_TAB_INDEX;
    default:
      return null;
  }
}

export function ReviewStageTabs({
  value,
  counts,
  onValueChange,
}: ReviewStageTabsProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const moveFocus = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const target = getFocusTarget(event.key, index);
    if (target === null) return;

    event.preventDefault();
    tabRefs.current[target]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Applicant stage"
      className="scrollbar-hidden flex gap-1 overflow-x-auto border-b border-border-subtle md:gap-8"
    >
      {APPLICANT_REVIEW_STAGES.map((stage, index) => {
        const isActive = stage === value;
        const count = counts[stage];

        return (
          <button
            key={stage}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls="applicant-review-panel"
            tabIndex={isActive ? 0 : -1}
            onKeyDown={(event) => moveFocus(event, index)}
            onClick={() => !isActive && onValueChange(stage)}
            className={cn(
              "-mb-px flex shrink-0 items-center gap-2 rounded-t-lg border-b-2 px-2 py-3 text-body-sm font-medium whitespace-nowrap transition-colors md:px-5 md:py-2.5",
              isActive
                ? "border-primary bg-primary-subtle text-primary"
                : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
            )}
          >
            {APPLICATION_STATUS_LABELS[stage]}
            <span
              className={cn(
                "min-w-6 rounded-full px-2 py-0.5 text-center text-caption font-semibold tabular-nums",
                isActive
                  ? "bg-primary-subtle text-primary"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {count === undefined ? "–" : count.toLocaleString()}
              <span className="sr-only"> applicants</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
