"use client";

import { useState } from "react";

import { Button } from "@/components/ui";

import { APPLICANT_REVIEW_MOBILE_LIST_COUNT } from "@/lib/constants";
import { ApiApplicant } from "@/lib/schemas";
import { pluralize } from "@/lib/utils";
import { ReviewListItem } from "./review-list-item";

interface ReviewMobileApplicantListProps {
  applicants: ApiApplicant[];
  selectedId: string;
  stageLabel: string;
  isDisabled: boolean;
  onSelect: (jobApplicationId: string) => void;
}

export function ReviewMobileApplicantList({
  applicants,
  selectedId,
  stageLabel,
  isDisabled,
  onSelect,
}: ReviewMobileApplicantListProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (applicants.length === 0) {
    return null;
  }

  const shownApplicants = isExpanded
    ? applicants
    : applicants.slice(0, APPLICANT_REVIEW_MOBILE_LIST_COUNT);
  const hiddenCount = applicants.length - APPLICANT_REVIEW_MOBILE_LIST_COUNT;

  return (
    <section
      aria-label="Applicants in this view"
      className="rounded-xl border border-border bg-card md:hidden"
    >
      <h3 className="border-b border-border-subtle p-4 text-body-md font-semibold">
        {stageLabel} applicants
      </h3>
      <ul className="flex flex-col gap-2.5 p-4">
        {shownApplicants.map((applicant) => (
          <li key={applicant.jobApplicationId}>
            <ReviewListItem
              applicant={applicant}
              isSelected={applicant.jobApplicationId === selectedId}
              isDisabled={isDisabled}
              onSelect={onSelect}
            />
          </li>
        ))}
      </ul>
      {hiddenCount > 0 && (
        <Button
          variant="tertiary"
          fullWidth
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded((value) => !value)}
          className="rounded-t-none border-t border-border-subtle"
        >
          {isExpanded
            ? "Show fewer applicants"
            : pluralize({
                length: hiddenCount,
                singular: "Show 1 more applicant",
                plural: `Show ${hiddenCount} more applicants`,
                empty: "Show all applicants",
              })}
        </Button>
      )}
    </section>
  );
}
