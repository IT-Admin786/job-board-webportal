"use server";

import serverApi from "@/lib/api/common/server-request";
import {
  ApiApplicantScreeningQuestion,
  ApiJob,
  ApiJobCategoryList,
  ApiJobDetail,
  applicantScreeningQuestionListApiSchema,
  jobApiDataSchema,
  jobCategoryApiDataSchema,
  jobDetailApiSchema,
} from "@/lib/schemas/jobs";
import { handleApiError } from "@/lib/utils";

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

export async function getJobDetail(
  slug: string,
): Promise<ApiResponse<ApiJobDetail>> {
  try {
    const response = await serverApi({ path: `/jobs/${slug}` });

    return {
      ...response,
      data: response?.data
        ? jobDetailApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getJobScreeningQuestions(
  jobId: string,
): Promise<ApiResponse<ApiApplicantScreeningQuestion[]>> {
  try {
    const response = await serverApi({
      path: `/jobs/${jobId}/screening-questions`,
    });

    return {
      ...response,
      data: response?.data
        ? applicantScreeningQuestionListApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getJobsCategories(
  query?: BaseApiQueryParams,
): Promise<ApiResponse<ApiJobCategoryList>> {
  try {
    const response = await serverApi({ path: "/job-categories", query });
    return {
      ...response,
      data: response?.data ? jobCategoryApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
