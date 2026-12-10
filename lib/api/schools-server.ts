import { SCHOOL_DETAIL_CACHE_MAX_AGE_SECONDS } from "@/lib/constants";
import {
  ApiJob,
  ApiSchoolPublic,
  jobApiDataSchema,
  schoolPublicApiSchema,
} from "@/lib/schemas";
import type { SchoolJobsQueryParams } from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { publicServerApi } from "./common/server-request";

const SCHOOL_DETAIL_FETCH_OPTIONS = {
  cache: "force-cache",
  next: { revalidate: SCHOOL_DETAIL_CACHE_MAX_AGE_SECONDS },
} as const;

/** A listed school for its public page, cached for SCHOOL_DETAIL_CACHE_MAX_AGE_SECONDS. */
export async function getSchoolBySlug(
  slug: string,
): Promise<ApiResponse<ApiSchoolPublic>> {
  try {
    const response = await publicServerApi({
      path: `/schools/${slug}`,
      fetchOptions: SCHOOL_DETAIL_FETCH_OPTIONS,
    });

    return {
      ...response,
      data: response?.data
        ? schoolPublicApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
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
