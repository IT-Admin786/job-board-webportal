"use client";

import { ArrowUpDown, List, SlidersHorizontal } from "lucide-react";
import { ReactNode, useState } from "react";

import {
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui";

import { APPLICANT_SORT_OPTIONS } from "@/lib/constants";
import {
  ApplicantSortOption,
  ApplicantsQueryParams,
  ApplicationFilters,
  JobApplicationStatusEnum,
} from "@/lib/types";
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
  onFiltersClear: () => void;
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
  onFiltersClear,
  resultCount,
  isDisabled,
}: ReviewToolbarProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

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
            Filters
            {activeFilterCount > 0 && (
              <Badge
                tone="primary"
                className="flex items-center justify-center rounded-full bg-primary text-primary-foreground"
              >
                {activeFilterCount}
                <span className="sr-only"> applied</span>
              </Badge>
            )}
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

      <ApplicantFilterDrawer
        open={isFilterOpen}
        onOpenChange={setIsFilterOpen}
        listQuery={listQuery}
        stage={stage}
        filters={filters}
        onApply={onFiltersChange}
        onClear={onFiltersClear}
      />
    </section>
  );
}
