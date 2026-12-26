"use client";

import { useState } from "react";

import { reverseGeocodeApi, searchLocationsApi } from "@/lib/api";
import type { ApiLocationAutocomplete } from "@/lib/schemas/home";
import type { LocationSelectOption } from "@/lib/types";
import { hasText } from "@/lib/utils";
import { useApiSelect } from "@/hooks/use-api-select";

type UseLocationSearchOptions = {
  value: LocationSelectOption | null;
  onValueChange: (value: LocationSelectOption | null) => void;
};
/** Drives a Select with LocationIQ results; `value` carries the selected location's lat/lng directly. */
export function useLocationSearch(options: UseLocationSearchOptions) {
  const [isLocating, setIsLocating] = useState(false);

  const { selectOptions, isLoading, setSearch } = useApiSelect<
    ApiLocationAutocomplete,
    LocationSelectOption
  >({
    queryKey: ["location-search"],
    fetchFunction: searchLocationsApi,
    objectToSelectOption: (result) => ({
      value: result.placeId ?? "",
      label: result.displayName ?? "",
      latitude: Number(result.latitude),
      longitude: Number(result.longitude),
      address: result.address,
    }),
  });

  const useCurrentLocation = () => {
    if (!("geolocation" in navigator)) {
      return;
    }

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

        const displayName = currentLocationResult.data?.displayName;

        options.onValueChange({
          value: "current-location",
          label: hasText(displayName) ? displayName : "Current location",
          latitude: coords.latitude,
          longitude: coords.longitude,
          address: currentLocationResult.data?.address,
        });

        setIsLocating(false);
      },
      () => {
        setIsLocating(false);
      },
      { enableHighAccuracy: false, timeout: 5_000, maximumAge: 300_000 },
    );
  };

  const getEmptyText = () => {
    if (isLocating) {
      return "Getting your current location…";
    }

    return isLoading ? "Searching…" : "No locations found";
  };

  return {
    items: selectOptions,
    filter: null,
    emptyText: getEmptyText(),
    onInputValueChange: (text: string) => setSearch(text),
    useCurrentLocation,
    isLocating,
  };
}
