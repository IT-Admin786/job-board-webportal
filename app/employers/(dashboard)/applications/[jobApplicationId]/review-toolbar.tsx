"use client";

import { ArrowUpDown, List, SlidersHorizontal, X } from "lucide-react";
import { ReactNode, useState } from "react";

import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui";

import { APPLICANT_SORT_OPTIONS, DateFormat } from "@/lib/constants";
import {
  ApplicantFilterChip,
  ApplicantSortOption,
  ApplicantsQueryParams,
  ApplicationFilters,
  JobApplicationStatusEnum,
} from "@/lib/types";
import { safeDateFormat } from "@/lib/utils";
import { ApplicantFilterDrawer } from "./applicant-filter-drawer";

interface ReviewToolbarProps {
  navigation: ReactNode;
  onViewAll: () => void;
  sort: ApplicantSortOption;
  onSortChange: (value: string) => void;
  listQuery: ApplicantsQueryParams;
  stage: JobApplicationStatusEnum;
  filters: ApplicationFilters;
  activeFilterCount: number;
  onFiltersChange: (changes: Partial<ApplicationFilters>) => void;
  resultCount: number;
  /** Changing the view while a decision saves would race it. */
  isDisabled: boolean;
}

export function ReviewToolbar({
  navigation,
  onViewAll,
  sort,
  onSortChange,
  listQuery,
  stage,
  filters,
  activeFilterCount,
  onFiltersChange,
  resultCount,
  isDisabled,
}: ReviewToolbarProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const dateRange = [
    safeDateFormat(filters.dateFrom, DateFormat.DATE, null),
    safeDateFormat(filters.dateTo, DateFormat.DATE, null),
  ];
  const chips = [
    filters.location && {
      id: "location",
      label: `Location: ${filters.location}`,
      onRemove: () => onFiltersChange({ location: "" }),
    },
    (filters.dateFrom || filters.dateTo) && {
      id: "applied",
      label: `Applied: ${dateRange[0] ?? "Any"} – ${dateRange[1] ?? "Today"}`,
      onRemove: () =>
        onFiltersChange({ dateFrom: undefined, dateTo: undefined }),
    },
  ].filter((chip): chip is ApplicantFilterChip => Boolean(chip));

  return (
    <section
      aria-label="Navigate and filter applicants"
      className="flex flex-col gap-3"
    >
      <div className="flex flex-col gap-2 md:flex-row md:items-center">
        <div className="flex flex-1 flex-wrap items-center gap-2">
          {navigation}
          <Button
            variant="ghost"
            className="bg-card"
            aria-haspopup="dialog"
            leadingIcon={<SlidersHorizontal className="size-4" />}
            disabled={isDisabled}
            onClick={() => setIsFilterOpen(true)}
          >
            Filters{activeFilterCount > 0 ? ` · ${activeFilterCount}` : ""}
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            className="flex-1 md:flex-none"
            leadingIcon={<List className="size-4" />}
            onClick={onViewAll}
            disabled={resultCount === 0}
          >
            View all applicants
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex-1 bg-card md:flex-none"
                leadingIcon={<ArrowUpDown className="size-4" />}
                disabled={isDisabled}
              >
                Sort: {sort.label}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Sort applicants</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup
                value={sort.value}
                onValueChange={onSortChange}
              >
                {APPLICANT_SORT_OPTIONS.map((option) => (
                  <DropdownMenuRadioItem
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {chips.length > 0 && (
        <ul aria-label="Active filters" className="flex flex-wrap gap-2">
          {chips.map((chip) => (
            <li key={chip.id}>
              <button
                type="button"
                disabled={isDisabled}
                onClick={chip.onRemove}
                aria-label={`Remove filter ${chip.label}`}
                className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-caption font-medium text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-60"
              >
                {chip.label}
                <X className="size-3.5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <ApplicantFilterDrawer
        open={isFilterOpen}
        onOpenChange={setIsFilterOpen}
        listQuery={listQuery}
        stage={stage}
        filters={filters}
        onApply={onFiltersChange}
      />
    </section>
  );
}
