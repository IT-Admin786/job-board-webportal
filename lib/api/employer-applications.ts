import {
  ApiApplicant,
  ApiApplicantDetails,
  ApiScreeningAnswer,
  applicantDetailsApiSchema,
  applicantListApiSchema,
  screeningAnswerApiSchema,
} from "@/lib/schemas";
import { ApplicantsQueryParams } from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { api } from "./common/request";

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

export async function getEmployerApplicantScreeningAnswers(
  jobApplicationId: string,
): Promise<ApiResponse<ApiScreeningAnswer>> {
  try {
    const response = await api({
      path: `/employer/jobs/applicants/${jobApplicationId}/screening-answers`,
    });
    return {
      ...response,
      data: response?.data
        ? screeningAnswerApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
