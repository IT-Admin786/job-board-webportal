"use client";

import { X } from "lucide-react";
import { useState } from "react";

import { SearchInput } from "@/components/common";
import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui";

import { ApiApplicant } from "@/lib/schemas";
import { getApplicantName, pluralize } from "@/lib/utils";
import { ReviewListItem } from "./review-list-item";

interface ReviewListDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  applicants: ApiApplicant[];
  selectedId: string;
  contextLabel: string;
  isDisabled?: boolean;
  onSelect: (jobApplicationId: string) => void;
}

export function ReviewListDrawer({
  open,
  onOpenChange,
  contextLabel,
  ...props
}: ReviewListDrawerProps) {
  return (
    <Drawer swipeDirection="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-full w-full max-w-md">
        <ReviewListDrawerBody
          onOpenChange={onOpenChange}
          contextLabel={contextLabel}
          {...props}
        />
      </DrawerContent>
    </Drawer>
  );
}

const ReviewListDrawerBody = ({
  onOpenChange,
  applicants,
  selectedId,
  contextLabel,
  isDisabled = false,
  onSelect,
}: Omit<ReviewListDrawerProps, "open">) => {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const listed = applicants.filter((applicant) =>
    getApplicantName(applicant).toLowerCase().includes(normalizedQuery),
  );

  return (
    <>
      <DrawerHeader className="gap-3 border-b border-border-subtle pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <DrawerTitle className="text-heading-sm font-semibold">
              All applicants
            </DrawerTitle>
            <DrawerDescription>
              {contextLabel} ·{" "}
              {pluralize({
                length: applicants.length,
                singular: "applicant",
                plural: "applicants",
                empty: "No applicants",
                showCount: true,
              })}
            </DrawerDescription>
          </div>
          <DrawerClose
            render={
              <Button variant="tertiary" size="icon-sm" aria-label="Close">
                <X className="size-4" />
              </Button>
            }
          />
        </div>
        <SearchInput
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          isNotEmpty={query.length > 0}
          onClear={() => setQuery("")}
          placeholder="Search this list"
          aria-label="Search this list"
        />
      </DrawerHeader>

      <ul
        aria-label="Applicants"
        className="flex flex-1 flex-col gap-2.5 overflow-y-auto px-5 pt-1 pb-5"
      >
        {listed.map((applicant) => (
          <li key={applicant.jobApplicationId}>
            <ReviewListItem
              applicant={applicant}
              isSelected={applicant.jobApplicationId === selectedId}
              isDisabled={isDisabled}
              onSelect={(jobApplicationId) => {
                onSelect(jobApplicationId);
                onOpenChange(false);
              }}
            />
          </li>
        ))}
        {listed.length === 0 && (
          <li className="p-6 text-center text-body-sm text-muted-foreground">
            {normalizedQuery
              ? `No applicants in this list match “${query.trim()}”.`
              : "There are no applicants in this list."}
          </li>
        )}
      </ul>
    </>
  );
};
