import { ApiJob, jobApiDataSchema } from "@/lib/schemas";
import { AllJobFiltersQueryParams } from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { api } from "./common/request";

export async function getJobsClient(
  query?: AllJobFiltersQueryParams,
): Promise<ApiPaginationResponse<ApiJob[]>> {
  try {
    const response = await api({ path: "/jobs", query });
    return {
      ...response,
      data: response?.data ? jobApiDataSchema.parse(response.data) : [],
      query,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
