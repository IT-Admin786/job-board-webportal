"use server";

import serverApi from "@/lib/api/common/server-request";
import {
  LOCATION_SEARCH_MIN_QUERY_LENGTH,
  LOCATION_SEARCH_RESULT_LIMIT,
  REVERSE_GEOCODE_API_URL,
  REVERSE_GEOCODE_USER_AGENT,
} from "@/lib/constants";
import {
  ApiLocationAutocomplete,
  locationAutocompleteApiDataSchema,
  reverseGeocodeApiSchema,
} from "@/lib/schemas/home";
import { handleApiError } from "@/lib/utils";

export async function searchLocationsApi(
  query: BaseApiQueryParams,
): Promise<ApiResponse<ApiLocationAutocomplete[]>> {
  const search = query.search?.trim() ?? "";

  if (search.length < LOCATION_SEARCH_MIN_QUERY_LENGTH) {
    return { success: true, message: "", data: [] };
  }

  try {
    const response = await serverApi({
      path: "/global/locations/autocomplete",
      query: { search, limit: String(LOCATION_SEARCH_RESULT_LIMIT) },
    });

    return {
      ...response,
      data: response?.data
        ? locationAutocompleteApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function reverseGeocodeApi(
  latitude: number,
  longitude: number,
): Promise<ApiResponse<ApiLocationAutocomplete>> {
  try {
    const url = new URL(REVERSE_GEOCODE_API_URL);
    url.searchParams.set("format", "jsonv2");
    url.searchParams.set("lat", String(latitude));
    url.searchParams.set("lon", String(longitude));

    const response = await fetch(url, {
      headers: { "User-Agent": REVERSE_GEOCODE_USER_AGENT },
    });
    const parsed = reverseGeocodeApiSchema.parse(await response.json());

    return {
      success: true,
      message: "",
      data: {
        placeId: parsed.place_id !== undefined ? String(parsed.place_id) : undefined,
        displayName: parsed.display_name,
        latitude: String(latitude),
        longitude: String(longitude),
      },
    };
  } catch (e) {
    return handleApiError(e);
  }
}
