"use client";

import { Minus, Plus, X } from "lucide-react";
import { useState } from "react";

import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui";

import {
  APPLICANT_FILTER_SECTIONS,
  CUSTOM_DATE_RANGE_OPTION,
  EMPTY_APPLICANT_FILTER_DRAFT,
} from "@/lib/constants";
import {
  ApplicantFilterCountsQueryParams,
  ApplicantFilterDraft,
  ApplicantsQueryParams,
  ApplicationFilters,
  JobApplicationStatusEnum,
} from "@/lib/types";
import {
  getApplicantFilterCount,
  getApplicantFilterDraft,
  getApplicantFilterQuery,
  getAppliedWithinValue,
  getDraftFilters,
  pluralize,
} from "@/lib/utils";
import {
  useApplicantFilterCounts,
  useApplicantLocations,
  useDebounce,
} from "@/hooks";
import { ApplicantFilterFieldInput } from "./applicant-filter-field-input";

interface ApplicantFilterDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  listQuery: ApplicantsQueryParams;
  stage: JobApplicationStatusEnum;
  filters: ApplicationFilters;
  onApply: (changes: Partial<ApplicationFilters>) => void;
  onClear: () => void;
}

export function ApplicantFilterDrawer({
  open,
  ...props
}: ApplicantFilterDrawerProps) {
  return (
    <Drawer
      swipeDirection="right"
      open={open}
      onOpenChange={props.onOpenChange}
    >
      <DrawerContent className="h-full w-full max-w-lg">
        <DrawerHeader className="flex-row items-start justify-between gap-3 border-b border-border-subtle pb-4">
          <div className="flex flex-col gap-1">
            <DrawerTitle className="text-heading-sm font-semibold">
              Filter applicants
            </DrawerTitle>
            <DrawerDescription>
              Filters apply to the selected tab, list, and candidate navigation.
            </DrawerDescription>
          </div>
          <DrawerClose
            render={
              <Button variant="tertiary" size="icon-sm" aria-label="Close">
                <X className="size-4" />
              </Button>
            }
          />
        </DrawerHeader>
        <FilterDrawerBody {...props} />
      </DrawerContent>
    </Drawer>
  );
}

const FilterDrawerBody = ({
  onOpenChange,
  listQuery,
  stage,
  filters,
  onApply,
  onClear,
}: Omit<ApplicantFilterDrawerProps, "open">) => {
  const [draft, setDraft] = useState(() => getApplicantFilterDraft(filters));
  /** One section is open at a time, starting with the first. */
  const [openSection, setOpenSection] = useState(
    APPLICANT_FILTER_SECTIONS.at(0)?.key,
  );
  const currentRole = useDebounce({ value: draft.currentRole });
  const hasCustomRange =
    getAppliedWithinValue(filters) === String(CUSTOM_DATE_RANGE_OPTION.value);
  const countFilters = getDraftFilters({ ...draft, currentRole }, filters);
  const { locationOptions, isLocationsLoading, isLocationsError } =
    useApplicantLocations(listQuery.jobId, filters.location);

  const countQuery: ApplicantFilterCountsQueryParams = {
    jobId: listQuery.jobId,
    stage,
    ...getApplicantFilterQuery(countFilters),
  };
  const { isCountsLoading, isCalculating, isError, matchCount, optionCounts } =
    useApplicantFilterCounts(
      countQuery,
      currentRole !== draft.currentRole.trim(),
    );
  const appliedCount = getApplicantFilterCount(countFilters);
  const hasAppliedFilters = getApplicantFilterCount(filters) > 0;
  const isDraftEmpty =
    getApplicantFilterCount(getDraftFilters(draft, filters)) === 0;
  /** A failed count doesn't block applying; the list shows its own error. */
  const canApply =
    !isCalculating && (isError || matchCount > 0 || appliedCount === 0);

  const toggleSection = (section: string) =>
    setOpenSection((current) => (current === section ? undefined : section));

  const updateDraft = <Key extends keyof ApplicantFilterDraft>(
    key: Key,
    value: ApplicantFilterDraft[Key],
  ) => setDraft((current) => ({ ...current, [key]: value }));

  /** Clears the selections and the filters already applied, so the drawer stays open for new ones. */
  const resetAll = () => {
    setDraft(EMPTY_APPLICANT_FILTER_DRAFT);
    if (hasAppliedFilters) {
      onClear();
    }
  };

  const apply = () => {
    onApply(getDraftFilters(draft, filters));
    onOpenChange(false);
  };

  return (
    <>
      <div className="custom-scrollbar flex-1 overflow-y-auto overscroll-contain">
        {APPLICANT_FILTER_SECTIONS.map((section) => {
          const isOpen = openSection === section.key;
          const sectionId = `filter-section-${section.key}`;

          return (
            <section
              key={section.key}
              className="border-t border-border-subtle"
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? sectionId : undefined}
                  onClick={() => toggleSection(section.key)}
                  className="flex min-h-12 w-full items-center justify-between px-4 text-left text-body-md font-semibold hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset"
                >
                  {section.label}
                  {isOpen ? (
                    <Minus aria-hidden="true" className="size-4" />
                  ) : (
                    <Plus aria-hidden="true" className="size-4" />
                  )}
                </button>
              </h3>
              {isOpen && (
                <div
                  id={sectionId}
                  className="grid gap-5 px-4 pt-2 pb-6 sm:grid-cols-2"
                >
                  {section.fields.map((field) => (
                    <ApplicantFilterFieldInput
                      key={field.key}
                      field={field}
                      draft={draft}
                      hasCustomRange={hasCustomRange}
                      locationOptions={locationOptions}
                      isLocationsLoading={isLocationsLoading}
                      isLocationsError={isLocationsError}
                      optionCounts={optionCounts}
                      isCountsLoading={isCountsLoading}
                      onChange={updateDraft}
                    />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <DrawerFooter className="safe-area-bottom flex-row gap-2 border-t border-border-subtle pt-4">
        <Button
          variant="secondary"
          className="flex-1"
          disabled={isDraftEmpty && !hasAppliedFilters}
          onClick={resetAll}
        >
          Reset All
        </Button>
        <Button className="flex-1" disabled={!canApply} onClick={apply}>
          {isCalculating
            ? "Calculating…"
            : isError
              ? "Apply Filters"
              : pluralize({
                  length: matchCount,
                  singular: "Show 1 Applicant",
                  plural: `Show ${matchCount} Applicants`,
                  empty: appliedCount === 0 ? "Clear Filters" : "No Applicants",
                })}
        </Button>
      </DrawerFooter>
    </>
  );
};
