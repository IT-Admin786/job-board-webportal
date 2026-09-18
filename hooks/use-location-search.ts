"use client";

import { useState } from "react";

import { useApiSelect } from "@/hooks/use-api-select";
import { reverseGeocodeApi, searchLocationsApi } from "@/lib/api";
import type { ApiLocationAutocomplete } from "@/lib/schemas/home";
import type { LocationSelectOption } from "@/lib/types";

/** Drives a Select with LocationIQ results; `value` carries the selected location's lat/lng directly. */
export function useLocationSearch() {
  const [value, setValue] = useState<LocationSelectOption | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  const { selectOptions, isLoading, setSearch } = useApiSelect<
    ApiLocationAutocomplete,
    undefined
  >({
    queryKey: ["location-search"],
    fetchFunction: searchLocationsApi,
    selectedItemValue: undefined,
    objectToSelectOption: (result) => ({
      value: result.placeId ?? "",
      label: result.displayName ?? "",
      latitude: Number(result.latitude),
      longitude: Number(result.longitude),
    }),
  });

  const useCurrentLocation = () => {
    if (!navigator.geolocation) return;

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const response = await reverseGeocodeApi(latitude, longitude);

        setValue({
          value: "current-location",
          label: response.data?.displayName || "Current location",
          latitude,
          longitude,
        });
        setIsLocating(false);
      },
      () => setIsLocating(false),
      { enableHighAccuracy: true, timeout: 10_000 },
    );
  };

  return {
    items: selectOptions as LocationSelectOption[],
    value,
    onValueChange: setValue,
    filter: null,
    emptyText: isLoading ? "Searching…" : "No locations found",
    onInputValueChange: (text: string) => setSearch(text),
    useCurrentLocation,
    isLocating,
  };
}
