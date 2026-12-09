"use client";

import { useQuery } from "@tanstack/react-query";
import { CircleAlert, Loader2, Minus, Plus, SearchX, X } from "lucide-react";
import { useId, useState } from "react";

import { CommonSelect, InputWithLabel } from "@/components/common";
import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  Label,
} from "@/components/ui";

import { getEmployerApplicants } from "@/lib/api";
import {
  ANY_FILTER_OPTION,
  APPLICANT_FILTER_KEYS,
  APPLICANT_FILTER_SECTIONS,
  APPLICATION_STATUS_LABELS,
  CUSTOM_DATE_RANGE_OPTION,
  DateFormat,
  DEFAULT_OPEN_FILTER_SECTIONS,
  EMPTY_APPLICANT_FILTER_DRAFT,
  FILTER_NOT_AVAILABLE_MESSAGE,
} from "@/lib/constants";
import {
  ApplicantFilterDraft,
  ApplicantFilterField,
  ApplicantFilterFieldKindEnum,
  ApplicantsQueryParams,
  ApplicationFilters,
  JobApplicationStatusEnum,
} from "@/lib/types";
import {
  cn,
  getAppliedWithinStartDate,
  getAppliedWithinValue,
  pluralize,
  safeDateFormat,
} from "@/lib/utils";
import { useDebounce } from "@/hooks";
import { ApplicantRangeFilter } from "./applicant-range-filter";

interface ApplicantFilterDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  listQuery: ApplicantsQueryParams;
  stage: JobApplicationStatusEnum;
  filters: ApplicationFilters;
  onApply: (changes: Partial<ApplicationFilters>) => void;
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
}: Omit<ApplicantFilterDrawerProps, "open">) => {
  const initialAppliedWithin = getAppliedWithinValue(
    filters.dateFrom,
    filters.dateTo,
  );
  const fieldIdPrefix = useId();
  const [draft, setDraft] = useState<ApplicantFilterDraft>({
    location: filters.location,
    appliedWithin: initialAppliedWithin,
  });
  const [openSections, setOpenSections] = useState<string[]>(
    DEFAULT_OPEN_FILTER_SECTIONS,
  );
  const location = useDebounce({ value: draft.location });
  const hasCustomRange =
    initialAppliedWithin === String(CUSTOM_DATE_RANGE_OPTION.value);
  const dateRange =
    draft.appliedWithin === String(CUSTOM_DATE_RANGE_OPTION.value)
      ? { dateFrom: filters.dateFrom, dateTo: filters.dateTo }
      : {
          dateFrom: getAppliedWithinStartDate(draft.appliedWithin),
          dateTo: undefined,
        };

  const countQuery: ApplicantsQueryParams = {
    ...listQuery,
    location: location || undefined,
    dateFrom:
      safeDateFormat(dateRange.dateFrom, DateFormat.DATE_IN_Y_M_D, null) ??
      undefined,
    dateTo:
      safeDateFormat(dateRange.dateTo, DateFormat.DATE_IN_Y_M_D, null) ??
      undefined,
    limit: "1",
  };
  const {
    data: countResponse,
    isFetching,
    isError: isCountRequestError,
    refetch,
  } = useQuery({
    queryKey: ["employer-applications", "filter-count", countQuery],
    queryFn: () => getEmployerApplicants(countQuery),
  });

  const isCalculating = isFetching || location !== draft.location.trim();
  const isError =
    !isCalculating && (isCountRequestError || countResponse?.success === false);
  const matchCount = countResponse?.total ?? 0;
  const appliedCount = [
    location,
    dateRange.dateFrom || dateRange.dateTo,
  ].filter(Boolean).length;
  const canApply =
    !isCalculating && !isError && (matchCount > 0 || appliedCount === 0);
  const applicantsLabel = pluralize({
    length: matchCount,
    singular: "matching applicant",
    plural: "matching applicants",
    empty: "No matching applicants",
    showCount: true,
  });

  const toggleSection = (section: string) =>
    setOpenSections((current) =>
      current.includes(section)
        ? current.filter((item) => item !== section)
        : [...current, section],
    );

  const apply = () => {
    onApply({ location: draft.location.trim(), ...dateRange });
    onOpenChange(false);
  };

  const renderField = (field: ApplicantFilterField) => {
    if (field.kind === ApplicantFilterFieldKindEnum.RANGE) {
      return <ApplicantRangeFilter key={field.key} field={field} />;
    }

    if (field.key === APPLICANT_FILTER_KEYS.LOCATION) {
      return (
        <InputWithLabel
          key={field.key}
          label={field.label}
          containerClassName="sm:col-span-2"
          inputProps={{
            type: "text",
            value: draft.location,
            placeholder: "City, state or country",
            onChange: (event) =>
              setDraft((current) => ({
                ...current,
                location: event.target.value,
              })),
          }}
        />
      );
    }

    if (field.kind === ApplicantFilterFieldKindEnum.SKILLS) {
      return (
        <div key={field.key} className="flex flex-col gap-1 sm:col-span-2">
          <p className="text-body-sm font-medium text-foreground">
            {field.label}
          </p>
          <p className="text-body-sm text-muted-foreground">
            {FILTER_NOT_AVAILABLE_MESSAGE}
          </p>
        </div>
      );
    }

    const isAppliedWithin = field.key === APPLICANT_FILTER_KEYS.APPLIED_WITHIN;
    const selectId = `${fieldIdPrefix}-${field.key}`;
    const options = [
      ANY_FILTER_OPTION,
      ...(isAppliedWithin && hasCustomRange ? [CUSTOM_DATE_RANGE_OPTION] : []),
      ...(field.options ?? []),
    ];

    return (
      <div key={field.key} className="flex flex-col gap-1.5">
        <Label htmlFor={selectId}>{field.label}</Label>
        <CommonSelect
          id={selectId}
          options={options}
          value={
            isAppliedWithin
              ? draft.appliedWithin
              : String(ANY_FILTER_OPTION.value)
          }
          onValueChange={
            isAppliedWithin
              ? (appliedWithin) =>
                  setDraft((current) => ({ ...current, appliedWithin }))
              : undefined
          }
          disabled={!field.isSupported}
          className="w-full"
        />
        {!field.isSupported && (
          <p className="text-caption text-muted-foreground">
            {FILTER_NOT_AVAILABLE_MESSAGE}
          </p>
        )}
      </div>
    );
  };

  return (
    <>
      <div className="flex-1 overflow-y-auto">
        <div
          role="status"
          aria-live="polite"
          className={cn(
            "m-4 rounded-lg border border-border p-3",
            isError && "border-destructive bg-destructive-subtle",
            !isCalculating && !isError && matchCount === 0 && "bg-muted",
            !isCalculating && !isError && matchCount > 0 && "bg-primary-subtle",
          )}
        >
          {isCalculating ? (
            <div className="flex gap-2">
              <Loader2
                aria-hidden="true"
                className="mt-0.5 size-4 animate-spin motion-reduce:animate-none"
              />
              <div>
                <p className="text-body-md font-semibold">
                  Calculating matches…
                </p>
                <p className="text-body-sm text-muted-foreground">
                  Your selected criteria are being checked.
                </p>
              </div>
            </div>
          ) : isError ? (
            <div className="flex gap-2">
              <CircleAlert
                aria-hidden="true"
                className="mt-0.5 size-4 text-destructive"
              />
              <div className="flex-1">
                <p className="text-body-md font-semibold">
                  Could not calculate matches
                </p>
                <p className="text-body-sm text-muted-foreground">
                  Your selections are saved. Try again.
                </p>
              </div>
              <Button size="sm" variant="ghost" onClick={() => refetch()}>
                Retry
              </Button>
            </div>
          ) : matchCount === 0 ? (
            <div className="flex gap-2">
              <SearchX aria-hidden="true" className="mt-0.5 size-4" />
              <div>
                <p className="text-body-md font-semibold">
                  No applicants match
                </p>
                <p className="text-body-sm text-muted-foreground">
                  Try widening the date range or removing a filter.
                </p>
              </div>
            </div>
          ) : (
            <>
              <p className="text-body-md font-semibold">{applicantsLabel}</p>
              <p className="text-body-sm text-muted-foreground">
                {APPLICATION_STATUS_LABELS[stage]} ·{" "}
                {pluralize({
                  length: appliedCount,
                  singular: "1 filter applied",
                  plural: `${appliedCount} filters applied`,
                  empty: "No filters applied",
                })}
              </p>
            </>
          )}
        </div>

        {APPLICANT_FILTER_SECTIONS.map((section) => {
          const isOpen = openSections.includes(section.key);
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
                  className="grid gap-5 px-4 pb-5 sm:grid-cols-2"
                >
                  {section.fields.map(renderField)}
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
          onClick={() => setDraft(EMPTY_APPLICANT_FILTER_DRAFT)}
        >
          Reset All
        </Button>
        <Button className="flex-1" disabled={!canApply} onClick={apply}>
          {isCalculating
            ? "Calculating…"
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
