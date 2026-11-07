import {
  ApiEmployerDashboardSummary,
  ApiJobPerformance,
  ApiRecentApplicant,
  employerDashboardSummaryApiSchema,
  jobPerformanceListApiSchema,
  recentApplicantListApiSchema,
} from "@/lib/schemas";
import {
  JobPerformanceQueryParams,
  RecentApplicantsQueryParams,
} from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { api } from "./common/request";

/** Headline counts for the logged in employer's school. */
export async function getEmployerDashboardSummary(): Promise<
  ApiResponse<ApiEmployerDashboardSummary>
> {
  try {
    const response = await api({ path: "/employer/jobs/dashboard-summary" });

    return {
      ...response,
      data: response?.data
        ? employerDashboardSummaryApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Applicant counts and dates for each of the logged in employer's jobs. */
export async function getEmployerJobPerformance(
  query?: JobPerformanceQueryParams,
): Promise<ApiPaginationResponse<ApiJobPerformance[]>> {
  try {
    const response = await api({
      path: "/employer/jobs/performance",
      query,
    });

    return {
      ...response,
      data: response?.data
        ? jobPerformanceListApiSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Latest applications to the logged in employer's jobs, drafts excluded. */
export async function getEmployerRecentApplicants(
  query?: RecentApplicantsQueryParams,
): Promise<ApiPaginationResponse<ApiRecentApplicant[]>> {
  try {
    const response = await api({
      path: "/employer/jobs/applicants/recent",
      query,
    });

    return {
      ...response,
      data: response?.data
        ? recentApplicantListApiSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
