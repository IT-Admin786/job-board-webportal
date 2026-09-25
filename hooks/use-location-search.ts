"use client";

import { useState } from "react";

import { reverseGeocodeApi, searchLocationsApi } from "@/lib/api";
import type { ApiLocationAutocomplete } from "@/lib/schemas/home";
import type { LocationSelectOption } from "@/lib/types";
import { useApiSelect } from "@/hooks/use-api-select";

type UseLocationSearchOptions = {
  defaultValue?: LocationSelectOption | null;
};
/** Drives a Select with LocationIQ results; `value` carries the selected location's lat/lng directly. */
export function useLocationSearch(options?: UseLocationSearchOptions) {
  const [value, setValue] = useState<LocationSelectOption | null>(
    options?.defaultValue ?? null,
  );
  const [isLocating, setIsLocating] = useState(false);

  const { selectOptions, isLoading, setSearch } =
    useApiSelect<ApiLocationAutocomplete>({
      queryKey: ["location-search"],
      fetchFunction: searchLocationsApi,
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
        const coords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };

        const currentLocationResult = await reverseGeocodeApi(
          coords.latitude,
          coords.longitude,
        );

        setValue({
          value: "current-location",
          label: currentLocationResult.data?.displayName || "Current location",
          latitude: coords.latitude,
          longitude: coords.longitude,
        });

        setIsLocating(false);
      },
      () => {
        setIsLocating(false);
      },
      { enableHighAccuracy: false, timeout: 5_000, maximumAge: 300_000 },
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
