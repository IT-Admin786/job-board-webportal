"use client";

import { useState } from "react";

import { useApiSelect } from "@/hooks/use-api-select";
import { searchLocationsApi } from "@/lib/api";
import type { LocationSelectOption } from "@/lib/types";

/** Drives a Select with LocationIQ results; `value` carries the selected location's lat/lng directly. */
export function useLocationSearch() {
  const [value, setValue] = useState<LocationSelectOption | null>(null);

  const { selectOptions, isLoading, setSearch } = useApiSelect<
    LocationSelectOption,
    undefined
  >({
    queryKey: ["location-search"],
    fetchFunction: searchLocationsApi,
    selectedItemValue: undefined,
    objectToSelectOption: (option) => option,
  });

  return {
    items: selectOptions as LocationSelectOption[],
    value,
    onValueChange: setValue,
    filter: null,
    emptyText: isLoading ? "Searching…" : "No locations found",
    onInputValueChange: (text: string, { reason }: { reason: string }) =>
      reason === "input-change" && setSearch(text),
  };
}
