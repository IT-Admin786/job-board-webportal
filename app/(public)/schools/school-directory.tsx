"use client";

import { useMemo, useState } from "react";

import { CommonSelect } from "@/components/common";
import { SchoolFilterPanel } from "@/components/schools";
import { Card, Skeleton } from "@/components/ui";

import { DEFAULT_SCHOOL_FILTERS, SCHOOL_SORT_OPTIONS } from "@/lib/constants";
import {
  SchoolSortByEnum,
  type LocationSelectOption,
  type SchoolFilters,
} from "@/lib/types";
import {
  formatStudentCount,
  getActiveSchoolFilterCount,
  getSchoolFiltersFromSearchParams,
  getSchoolLocationOption,
  getSchoolSearchParams,
  isEnumValue,
  pluralize,
} from "@/lib/utils";
import { useQueryParams, useSchools, useSchoolSummary } from "@/hooks";
import { SchoolResults } from "./school-results";
import { SchoolSearchBar } from "./school-search-bar";

const CLEARED_SCHOOL_SEARCH_PARAMS = {
  ...getSchoolSearchParams(DEFAULT_SCHOOL_FILTERS),
  page: null,
};

/** Filters and page live in the URL, so a filtered view can be shared, bookmarked and survives a refresh. */
export function SchoolDirectory() {
  const { searchParams, setParamsQuietly } = useQueryParams();
  const { filters, page } = useMemo(
    () => getSchoolFiltersFromSearchParams(searchParams),
    [searchParams],
  );
  const [searchText, setSearchText] = useState(filters.search);
  const [location, setLocation] = useState<LocationSelectOption | null>(() =>
    getSchoolLocationOption(filters),
  );

  const { schools, total, isLoading, isFetching, isError } = useSchools({
    filters,
    page,
  });
  const summary = useSchoolSummary();

  const updateFilters = (changes: Partial<SchoolFilters>) => {
    setParamsQuietly({ ...getSchoolSearchParams(changes), page: null });
  };

  const resetFilters = () => {
    setSearchText("");
    setLocation(null);
    setParamsQuietly(CLEARED_SCHOOL_SEARCH_PARAMS);
  };

  const changePage = (newPage: number) => {
    setParamsQuietly({ page: newPage > 1 ? newPage : null });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="flex min-h-screen flex-1 flex-col bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex w-full max-w-app flex-col gap-5 px-6 py-8">
          <div className="flex flex-col gap-1">
            <h1 className="text-heading-lg font-bold text-foreground">
              Explore Schools
            </h1>
            {summary ? (
              <p className="text-body-md text-muted-foreground">
                Discover {formatStudentCount(summary.totalSchools)} schools with{" "}
                <strong className="font-semibold text-success-600">
                  {pluralize({
                    length: summary.totalOpenJobs,
                    singular: "open role",
                    plural: "open roles",
                    showCount: true,
                    empty: "No open roles",
                  })}
                </strong>{" "}
                and find a place where your work makes a difference.
              </p>
            ) : (
              <Skeleton className="h-5 w-96 max-w-full" />
            )}
          </div>

          <SchoolSearchBar
            filters={filters}
            searchText={searchText}
            location={location}
            onSearchTextChange={setSearchText}
            onLocationChange={setLocation}
            onFiltersChange={updateFilters}
          />
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-app flex-1 flex-col gap-6 p-6 lg:flex-row">
        <SchoolFilterPanel
          filters={filters}
          activeFilterCount={getActiveSchoolFilterCount(filters)}
          onFiltersChange={updateFilters}
          onReset={resetFilters}
        />

        <Card
          as="section"
          edge="flush"
          tone="transparent"
          padded="none"
          aria-label="Schools"
          className="flex flex-1 flex-col gap-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            {isLoading ? (
              <Skeleton className="h-6 w-36" />
            ) : (
              <p
                className="text-heading-sm font-semibold text-foreground"
                aria-live="polite"
              >
                {formatStudentCount(total)}{" "}
                {pluralize({
                  length: total,
                  singular: "school",
                  plural: "schools",
                  empty: "No schools",
                })}{" "}
                found
              </p>
            )}
            <CommonSelect
              aria-label="Sort schools"
              className="w-56"
              options={SCHOOL_SORT_OPTIONS}
              value={filters.sortBy}
              onValueChange={(value) => {
                if (isEnumValue(SchoolSortByEnum, value)) {
                  updateFilters({ sortBy: value });
                }
              }}
            />
          </div>

          <SchoolResults
            schools={schools}
            total={total}
            page={page}
            isLoading={isLoading}
            isFetching={isFetching}
            isError={isError}
            onPageChange={changePage}
            onClearFilters={resetFilters}
          />
        </Card>
      </div>
    </main>
  );
}
