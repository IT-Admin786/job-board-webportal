import { SIMILAR_JOBS_LIMIT } from "@/lib/constants";
import {
  ApiCandidateApplication,
  ApiCandidateApplicationDetails,
  ApiCandidateApplicationStatusCounts,
  ApiCandidateSimilarJob,
  candidateApplicationDetailsApiSchema,
  candidateApplicationListApiSchema,
  candidateApplicationStatusCountsApiSchema,
  candidateSimilarJobListApiSchema,
} from "@/lib/schemas";
import { CandidateApplicationsQueryParams } from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { api } from "./common/request";

/** The logged in candidate's applications, newest first, drafts excluded. */
export async function getCandidateApplications(
  query?: CandidateApplicationsQueryParams,
): Promise<ApiPaginationResponse<ApiCandidateApplication[]>> {
  try {
    const response = await api({
      path: "/candidate/job-applications",
      query,
    });

    return {
      ...response,
      data: response?.data
        ? candidateApplicationListApiSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** How many of the logged in candidate's applications are in each status. */
export async function getCandidateApplicationStatusCounts(): Promise<
  ApiResponse<ApiCandidateApplicationStatusCounts>
> {
  try {
    const response = await api({
      path: "/candidate/job-applications/status-counts",
    });

    return {
      ...response,
      data: response?.data
        ? candidateApplicationStatusCountsApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** One of the logged in candidate's applications, with its answers and timeline. */
export async function getCandidateApplicationDetails(
  jobApplicationId: string,
): Promise<ApiResponse<ApiCandidateApplicationDetails>> {
  try {
    const response = await api({
      path: `/candidate/job-applications/${jobApplicationId}`,
    });

    return {
      ...response,
      data: response?.data
        ? candidateApplicationDetailsApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Open jobs near the applied job in the same category, nearest first. */
export async function getCandidateApplicationSimilarJobs(
  jobApplicationId: string,
  limit: number = SIMILAR_JOBS_LIMIT,
): Promise<ApiPaginationResponse<ApiCandidateSimilarJob[]>> {
  try {
    const response = await api({
      path: `/candidate/job-applications/${jobApplicationId}/similar-jobs`,
      query: { limit },
    });

    return {
      ...response,
      data: response?.data
        ? candidateSimilarJobListApiSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
