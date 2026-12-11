import {
  ApiSchoolPublic,
  ApiSchoolPublicSummary,
  schoolPublicListApiSchema,
  schoolPublicSummaryApiSchema,
} from "@/lib/schemas";
import { SchoolsQueryParams } from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { api } from "./common/request";

/** Listed schools with their open jobs count, most open jobs first by default. */
export async function getSchools(
  query?: SchoolsQueryParams,
): Promise<ApiPaginationResponse<ApiSchoolPublic[]>> {
  try {
    const response = await api({ path: "/schools", query });

    return {
      ...response,
      data: response?.data
        ? schoolPublicListApiSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Number of listed schools and their open jobs, for the listing header. */
export async function getSchoolSummary(): Promise<
  ApiResponse<ApiSchoolPublicSummary>
> {
  try {
    const response = await api({ path: "/schools/summary" });

    return {
      ...response,
      data: response?.data
        ? schoolPublicSummaryApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
