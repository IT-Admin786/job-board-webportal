"use client";

import { useCallback } from "react";
import type { ChangeEvent } from "react";
import type { ControllerRenderProps } from "react-hook-form";

import { searchLocationsApi } from "@/lib/api";
import type { LocationSuggestion, SelectOption } from "@/lib/types";
import { useApiSelect } from "@/hooks/use-api-select";

interface UseLocationSearchOptions {
  onLocationSelect?: (_location: LocationSuggestion) => void;
}

/** Only `onChange` is actually used, so any Controller's field (whatever its form values type) satisfies this. */
interface MinimalControllerField {
  onChange: (value: unknown) => void;
}

function toSelectOption(suggestion: LocationSuggestion): SelectOption {
  return { value: suggestion.placeId, label: suggestion.displayName };
}

/** Drives a Select (inside a Controller) with LocationIQ results via useApiSelect. */
export function useLocationSearch({
  onLocationSelect,
}: UseLocationSearchOptions = {}) {
  const {
    selectOptions,
    selectedOption,
    data,
    isLoading,
    setSearch,
    onValueChange: applyFieldValue,
  } = useApiSelect<LocationSuggestion, string | undefined>({
    queryKey: ["location-search"],
    fetchFunction: searchLocationsApi,
    selectedItemValue: undefined,
    objectToSelectOption: toSelectOption,
  });

  const onValueChange = useCallback(
    (field: MinimalControllerField, option: SelectOption | null) => {
      // useApiSelect types `field` against ItemType (LocationSuggestion) instead of the
      // caller's actual form values, which doesn't hold up generically; cast at this boundary.
      applyFieldValue(
        field as ControllerRenderProps<LocationSuggestion>,
        option,
      );
      const suggestion = data?.find((item) => item.placeId === option?.value);
      if (suggestion) onLocationSelect?.(suggestion);
    },
    [applyFieldValue, data, onLocationSelect],
  );

  return {
    items: selectOptions,
    value: selectedOption,
    onValueChange,
    filter: null,
    // Not passed as `isLoading`: that prop disables the field in Select, blocking typing mid-search.
    emptyText: isLoading ? "Searching…" : "No locations found",
    comboInputProps: {
      onChange: (event: ChangeEvent<HTMLInputElement>) =>
        setSearch(event.target.value),
    },
  };
}
