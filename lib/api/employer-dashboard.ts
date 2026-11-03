import {
  ApiApplicant,
  ApiApplicantDetails,
  ApiEmployerDashboardSummary,
  ApiJobPerformance,
  ApiRecentApplicant,
  applicantDetailsApiSchema,
  applicantListApiSchema,
  employerDashboardSummaryApiSchema,
  jobPerformanceListApiSchema,
  recentApplicantListApiSchema,
} from "@/lib/schemas";
import {
  ApplicantsQueryParams,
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

/** Every application to the logged in employer's jobs, drafts excluded. */
export async function getEmployerApplicants(
  query?: ApplicantsQueryParams,
): Promise<ApiPaginationResponse<ApiApplicant[]>> {
  try {
    const response = await api({
      path: "/employer/jobs/applicants",
      query,
    });

    return {
      ...response,
      data: response?.data ? applicantListApiSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** One application to the logged in employer's jobs, with its documents. */
export async function getEmployerApplicantDetails(
  jobApplicationId: string,
): Promise<ApiResponse<ApiApplicantDetails>> {
  try {
    const response = await api({
      path: `/employer/jobs/applicants/${jobApplicationId}`,
    });

    return {
      ...response,
      data: response?.data
        ? applicantDetailsApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
