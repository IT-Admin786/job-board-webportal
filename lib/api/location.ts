import { api } from "@/lib/api/common/request";
import {
  LOCATION_SEARCH_MIN_QUERY_LENGTH,
  LOCATION_SEARCH_RESULT_LIMIT,
} from "@/lib/constants";
import {
  ApiLocationAutocomplete,
  locationAutocompleteApiDataSchema,
  locationAutocompleteApiSchema,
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
    const response = await api({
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

/** Used from `useQuery` for caching — reverse geocoding is triggered on demand, not rendered server-side. */
export async function reverseGeocodeApi(
  latitude: number,
  longitude: number,
): Promise<ApiResponse<ApiLocationAutocomplete>> {
  try {
    const response = await api({
      path: "/global/location/reverse",
      query: { latitude: String(latitude), longitude: String(longitude) },
    });

    return {
      ...response,
      data: response?.data
        ? locationAutocompleteApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
