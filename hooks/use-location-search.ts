"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { useApiSelect } from "@/hooks/use-api-select";
import { reverseGeocodeApi, searchLocationsApi } from "@/lib/api";
import type { ApiLocationAutocomplete } from "@/lib/schemas/home";
import type { LocationSelectOption } from "@/lib/types";

/** Drives a Select with LocationIQ results; `value` carries the selected location's lat/lng directly. */
export function useLocationSearch() {
  const [value, setValue] = useState<LocationSelectOption | null>(null);
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);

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

  const { data: currentLocationResult, isFetching: isLocating } = useQuery({
    queryKey: ["reverse-geocode", coords?.latitude, coords?.longitude],
    queryFn: () => reverseGeocodeApi(coords!.latitude, coords!.longitude),
    enabled: coords !== null,
    staleTime: Infinity,
  });

  useEffect(() => {
    if (!coords || !currentLocationResult) return;

    setValue({
      value: "current-location",
      label: currentLocationResult.data?.displayName || "Current location",
      latitude: coords.latitude,
      longitude: coords.longitude,
    });
  }, [coords, currentLocationResult]);

  const useCurrentLocation = () => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      () => {},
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
