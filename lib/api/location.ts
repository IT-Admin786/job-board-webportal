"use server";

import {
  LOCATION_SEARCH_MIN_QUERY_LENGTH,
  LOCATION_SEARCH_RESULT_LIMIT,
} from "@/lib/constants";
import type { LocationSelectOption } from "@/lib/types";
import { env } from "@/env";

interface LocationIqSuggestion {
  place_id: string;
  display_name: string;
  lat: string;
  lon: string;
}

/** Server-only: the access token never reaches the browser. */
export async function searchLocationsApi(
  query: BaseApiQueryParams,
): Promise<ApiResponse<LocationSelectOption[]>> {
  const search = query.search?.trim() ?? "";

  if (search.length < LOCATION_SEARCH_MIN_QUERY_LENGTH) {
    return { success: true, message: "", data: [] };
  }

  const params = new URLSearchParams({
    key: env.LOCATIONIQ_ACCESS_TOKEN,
    q: search,
    limit: String(LOCATION_SEARCH_RESULT_LIMIT),
    format: "json",
  });

  const response = await fetch(`${env.LOCATIONIQ_AUTOCOMPLETE_URL}?${params}`);
  if (!response.ok) return { success: true, message: "", data: [] };

  const results: LocationIqSuggestion[] = await response.json();

  const data = results.map((result) => ({
    value: result.place_id,
    label: result.display_name,
    latitude: Number(result.lat),
    longitude: Number(result.lon),
  }));

  return { success: true, message: "", data };
}
