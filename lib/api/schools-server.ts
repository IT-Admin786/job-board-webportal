import {
  NOT_FOUND_STATUS_CODE,
  SCHOOL_DETAIL_CACHE_MAX_AGE_SECONDS,
} from "@/lib/constants";
import {
  ApiJob,
  ApiSchoolDetail,
  jobApiDataSchema,
  schoolDetailApiSchema,
} from "@/lib/schemas";
import type { SchoolJobsQueryParams } from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { publicServerApi } from "./common/server-request";

const SCHOOL_DETAIL_FETCH_OPTIONS = {
  cache: "force-cache",
  next: { revalidate: SCHOOL_DETAIL_CACHE_MAX_AGE_SECONDS },
} as const;

interface SchoolLookupResponse extends ApiResponse<ApiSchoolDetail> {
  /** True only when the API confirmed there is no listed school with this slug. */
  isNotFound: boolean;
}

/** A listed school for its public page, cached for SCHOOL_DETAIL_CACHE_MAX_AGE_SECONDS. */
export async function getSchoolBySlug(
  slug: string,
): Promise<SchoolLookupResponse> {
  try {
    const response: Response = await publicServerApi({
      path: `/schools/${encodeURIComponent(slug)}`,
      fetchOptions: SCHOOL_DETAIL_FETCH_OPTIONS,
      unwrapResponse: false,
    });
    if (response.status === NOT_FOUND_STATUS_CODE) {
      return { success: false, message: "School not found", isNotFound: true };
    }

    const body: ApiResponse<unknown> = await response.json();
    if (!response.ok || !body.success) {
      return { ...body, success: false, data: undefined, isNotFound: false };
    }

    return {
      ...body,
      data: schoolDetailApiSchema.parse(body.data),
      isNotFound: false,
    };
  } catch (e) {
    return { ...handleApiError(e), isNotFound: false };
  }
}

/** The first page of a school's open jobs, rendered on the server so search engines see them. */
export async function getSchoolJobsServer(
  query: SchoolJobsQueryParams,
): Promise<ApiPaginationResponse<ApiJob[]>> {
  try {
    const response = await publicServerApi({
      path: "/jobs",
      query,
      fetchOptions: SCHOOL_DETAIL_FETCH_OPTIONS,
    });

    return {
      ...response,
      data: response?.data ? jobApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
