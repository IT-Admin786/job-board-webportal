import {
  ApiCandidateApplication,
  ApiCandidateApplicationStatusCounts,
  candidateApplicationListApiSchema,
  candidateApplicationStatusCountsApiSchema,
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
