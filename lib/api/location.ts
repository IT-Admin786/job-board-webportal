import {
  LOCATIONIQ_AUTOCOMPLETE_URL,
  LOCATION_SEARCH_RESULT_LIMIT,
} from "@/lib/constants";
import type { LocationSuggestion } from "@/lib/types";
import { env } from "@/env";

interface LocationIqSuggestion {
  place_id: string;
  display_name: string;
  lat: string;
  lon: string;
}

/** Client-side call to LocationIQ's public Autocomplete API (the access token is a public key, safe to call directly from the browser). */
export async function searchLocations(
  query: string,
): Promise<LocationSuggestion[]> {
  const params = new URLSearchParams({
    key: env.NEXT_PUBLIC_LOCATIONIQ_ACCESS_TOKEN,
    q: query,
    limit: String(LOCATION_SEARCH_RESULT_LIMIT),
    format: "json",
  });

  const response = await fetch(`${LOCATIONIQ_AUTOCOMPLETE_URL}?${params}`);
  if (!response.ok) return [];

  const results: LocationIqSuggestion[] = await response.json();

  return results.map((result) => ({
    placeId: result.place_id,
    displayName: result.display_name,
    latitude: Number(result.lat),
    longitude: Number(result.lon),
  }));
}
