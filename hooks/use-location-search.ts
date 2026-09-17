"use client";

import type { Control, ControllerRenderProps } from "react-hook-form";
import { useWatch } from "react-hook-form";

import { useApiSelect } from "@/hooks/use-api-select";
import { searchLocationsApi } from "@/lib/api";
import type { LocationSelectOption, LocationSuggestion } from "@/lib/types";

export interface LocationFieldValues {
  location: string;
}

function toSelectOption(suggestion: LocationSuggestion): LocationSelectOption {
  return {
    value: suggestion.placeId,
    label: suggestion.displayName,
    latitude: suggestion.latitude,
    longitude: suggestion.longitude,
  };
}

/** Drives a Select (inside a Controller) with LocationIQ results via useApiSelect; the returned `value` already carries the selected location's lat/lng. */
export function useLocationSearch(control: Control<LocationFieldValues>) {
  // Reactive, not a constant: useApiSelect's `value` stays in sync with the Controller's
  // field only if `selectedItemValue` tracks what's actually selected on every render.
  const selectedValue = useWatch({ control, name: "location" });

  const {
    selectOptions,
    selectedOption,
    isLoading,
    setSearch,
    onValueChange: applyFieldValue,
  } = useApiSelect<LocationSuggestion, string | undefined>({
    queryKey: ["location-search"],
    fetchFunction: searchLocationsApi,
    selectedItemValue: selectedValue || undefined,
    objectToSelectOption: toSelectOption,
  });

  // useApiSelect declares selectOptions/selectedOption as plain SelectOption, but they're
  // actually built from toSelectOption above, so the extra lat/lng fields are always present.
  const items = selectOptions as LocationSelectOption[];
  const value = selectedOption as LocationSelectOption | null;

  const onValueChange = (
    field: ControllerRenderProps<LocationFieldValues, "location">,
    option: LocationSelectOption | null,
  ) => {
    // useApiSelect types `field` against ItemType (LocationSuggestion) instead of the
    // caller's actual form values, which doesn't hold up generically; cast at this boundary.
    applyFieldValue(
      field as unknown as ControllerRenderProps<LocationSuggestion>,
      option,
    );
  };

  const onInputValueChange = (
    inputValue: string,
    eventDetails: { reason: string },
  ) => {
    if (eventDetails.reason === "input-change") {
      setSearch(inputValue);
    }
  };

  return {
    items,
    value,
    onValueChange,
    onInputValueChange,
    filter: null,
    // Not passed as `isLoading`: that prop disables the field in Select, blocking typing mid-search.
    emptyText: isLoading ? "Searching…" : "No locations found",
  };
}
