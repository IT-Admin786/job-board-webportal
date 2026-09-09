"use server";

import { ApiJob, jobApiDataSchema } from "@/lib/schemas/jobs";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/api/common/server-request";

export async function getFeaturedJobs(
  query?: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiJob[]>> {
  try {
    const response = await serverApi({
      path: "/jobs",
      query: { featured: "true", ...query },
    });

    return {
      ...response,
      data: response?.data ? jobApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
