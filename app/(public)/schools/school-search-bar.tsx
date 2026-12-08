"use client";

import { useEffect, useRef } from "react";

import {
  CommonSelect,
  LocationSearchSelect,
  SearchInput,
} from "@/components/common";

import {
  DEFAULT_SCHOOL_RADIUS_IN_MILES,
  SCHOOL_RADIUS_OPTIONS,
} from "@/lib/constants";
import type { LocationSelectOption, SchoolFilters } from "@/lib/types";
import { getSchoolLocationFilters } from "@/lib/utils";
import { useDebounce } from "@/hooks";

interface SchoolSearchBarProps {
  filters: SchoolFilters;
  searchText: string;
  location: LocationSelectOption | null;
  onSearchTextChange: (searchText: string) => void;
  onLocationChange: (location: LocationSelectOption | null) => void;
  onFiltersChange: (changes: Partial<SchoolFilters>) => void;
}

/** Name search, location search and radius. The typed text and picked location are owned by the parent so it can clear them. */
export function SchoolSearchBar({
  filters,
  searchText,
  location,
  onSearchTextChange,
  onLocationChange,
  onFiltersChange,
}: SchoolSearchBarProps) {
  // Only a new debounced value is applied, so a search that changed elsewhere
  // (e.g. cleared by reset) is not overwritten by stale typed text.
  const debouncedSearch = useDebounce({ value: searchText });
  const appliedSearch = useRef(debouncedSearch);
  useEffect(() => {
    if (appliedSearch.current === debouncedSearch) return;

    appliedSearch.current = debouncedSearch;
    if (debouncedSearch !== filters.search) {
      onFiltersChange({ search: debouncedSearch });
    }
  }, [debouncedSearch, filters.search, onFiltersChange]);

  // Passed to LocationSearchSelect's onValueChange, not its onLocationChange:
  // "Use Current Location" only calls onValueChange.
  const changeLocation = (option: LocationSelectOption | null) => {
    onLocationChange(option);
    onFiltersChange(getSchoolLocationFilters(option));
  };

  const changeRadius = (value: string) => {
    const radius = Number(value);

    onFiltersChange({
      radialDistanceInMiles:
        radius === DEFAULT_SCHOOL_RADIUS_IN_MILES ? null : radius,
    });
  };

  return (
    <search
      className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 md:flex-row md:items-center"
      aria-label="School search"
    >
      <SearchInput
        containerClassName="flex-1 space-y-0"
        aria-label="Search by school name or district"
        placeholder="Search by school name or district"
        value={searchText}
        isNotEmpty={Boolean(searchText)}
        onChange={(event) => onSearchTextChange(event.target.value)}
        onClear={() => onSearchTextChange("")}
      />

      <div className="md:w-72">
        <LocationSearchSelect
          name="location"
          aria-label="City, state, or ZIP code"
          placeholder="City, state, or ZIP code"
          value={location}
          onValueChange={changeLocation}
          comboInputProps={{ className: "min-w-0" }}
        />
      </div>

      <CommonSelect
        aria-label="Search radius"
        className="w-full md:w-48"
        options={SCHOOL_RADIUS_OPTIONS}
        disabled={!filters.coordinates}
        value={String(
          filters.radialDistanceInMiles ?? DEFAULT_SCHOOL_RADIUS_IN_MILES,
        )}
        onValueChange={changeRadius}
      />
    </search>
  );
}
