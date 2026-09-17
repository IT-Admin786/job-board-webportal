"use server";

import serverApi from "@/lib/api/common/server-request";
import {
  LOCATION_SEARCH_MIN_QUERY_LENGTH,
  LOCATION_SEARCH_RESULT_LIMIT,
} from "@/lib/constants";
import {
  ApiLocationAutocomplete,
  locationAutocompleteApiDataSchema,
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
