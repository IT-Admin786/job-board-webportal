"use client";

import type { ChangeEvent } from "react";
import { useState } from "react";

import { searchLocations } from "@/lib/api";
import {
  LOCATION_SEARCH_DEBOUNCE_MS,
  LOCATION_SEARCH_MIN_QUERY_LENGTH,
} from "@/lib/constants";
import type { LocationSelectOption, LocationSuggestion } from "@/lib/types";

import { useDebouncedCallback } from "./use-debounced-callback";

interface UseLocationSearchOptions {
  onLocationSelect?: (_location: LocationSuggestion) => void;
}

/**
 * Drives a Select with LocationIQ autocomplete results; spread the return
 * value onto Select's props. Search is wired through comboInputProps.onChange
 * (a plain input event) rather than the root-level onInputValueChange prop,
 * since Select renders a different, two-field layout whenever
 * onInputValueChange is passed.
 */
export function useLocationSearch({
  onLocationSelect,
}: UseLocationSearchOptions = {}) {
  const [items, setItems] = useState<LocationSelectOption[]>([]);
  const [value, setValue] = useState<LocationSelectOption | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const debouncedSearch = useDebouncedCallback(async (term: string) => {
    const results = await searchLocations(term);
    setItems(
      results.map((suggestion) => ({
        value: suggestion.placeId,
        label: suggestion.displayName,
        suggestion,
      })),
    );
    setIsLoading(false);
  }, LOCATION_SEARCH_DEBOUNCE_MS);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const inputValue = event.target.value;

    if (inputValue.trim().length < LOCATION_SEARCH_MIN_QUERY_LENGTH) {
      setItems([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    debouncedSearch(inputValue);
  };

  const onValueChange = (selected: LocationSelectOption | null) => {
    setValue(selected);
    if (selected) onLocationSelect?.(selected.suggestion);
  };

  return {
    items,
    value,
    onValueChange,
    filter: null,
    emptyText: isLoading ? "Searching…" : "No locations found",
    comboInputProps: { onChange: handleChange },
  };
}
