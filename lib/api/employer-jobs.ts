import {
  ApiEmployerDistrict,
  ApiEmployerJob,
  ApiEmployerJobDetail,
  ApiEmployerSchool,
  ApiJobBenefitTemplate,
  ApiJobDetail,
  ApiJobProfile,
  ApiJobProfileScreeningQuestion,
  ApiJobProfileTemplate,
  ApiJobScreeningQuestion,
  ApiScreeningQuestionCategory,
  ApiSuggestedScreeningQuestion,
  employerDistrictListApiSchema,
  employerJobApiSchema,
  employerJobDetailApiSchema,
  employerSchoolApiSchema,
  employerSchoolListApiSchema,
  jobBenefitTemplateListApiSchema,
  jobDetailApiSchema,
  jobProfileListApiSchema,
  jobProfileScreeningQuestionListApiSchema,
  jobProfileTemplateListApiSchema,
  jobScreeningQuestionApiSchema,
  jobScreeningQuestionListApiSchema,
  screeningQuestionCategoryListApiSchema,
  suggestedScreeningQuestionListApiSchema,
} from "@/lib/schemas";
import {
  CreateJobScreeningQuestionsPayload,
  DeleteJobScreeningQuestionsPayload,
  JobProfileTemplateQueryParams,
  JobScreeningQuestionPayload,
  NewSchoolPayload,
  RequestMethod,
} from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { api } from "./common/request";

type EmployerJobPayload = Record<string, unknown>;

/** The logged in employer's school with its address; null when there is none. */
export async function getEmployerSchool(): Promise<
  ApiResponse<ApiEmployerSchool | null>
> {
  try {
    const response = await api({ path: "/employer/schools/me" });

    return {
      ...response,
      data: response?.data
        ? employerSchoolApiSchema.parse(response.data)
        : null,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Schools an employer without a school can pick for a job's location. */
export async function getEmployerSchoolsClient(
  query?: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiEmployerSchool[]>> {
  try {
    const response = await api({ path: "/employer/schools", query });

    return {
      ...response,
      data: response?.data
        ? employerSchoolListApiSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Adds an unverified school, for a job at a school that isn't listed. */
export async function createEmployerSchool(
  payload: NewSchoolPayload,
): Promise<ApiResponse<ApiEmployerSchool>> {
  try {
    const response = await api({
      path: "/employer/schools",
      method: RequestMethod.POST,
      body: payload,
    });

    return {
      ...response,
      data: response?.data
        ? employerSchoolApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Districts an employer can pick for a school they add. */
export async function getEmployerDistrictsClient(
  query?: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiEmployerDistrict[]>> {
  try {
    const response = await api({ path: "/employer/districts", query });

    return {
      ...response,
      data: response?.data
        ? employerDistrictListApiSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Active job profiles an employer can base a job on. */
export async function getJobProfilesClient(
  query?: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiJobProfile[]>> {
  try {
    const response = await api({ path: "/job-profiles", query });

    return {
      ...response,
      data: response?.data ? jobProfileListApiSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** One of the logged in employer's jobs, with its category, profile and address. */
export async function getEmployerJob(
  jobId: string,
): Promise<ApiResponse<ApiEmployerJobDetail>> {
  try {
    const response = await api({ path: `/employer/jobs/${jobId}/details` });

    return {
      ...response,
      data: response?.data
        ? employerJobDetailApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** One of the logged in employer's jobs as candidates see it, whatever its status. */
export async function getEmployerJobPreview(
  jobId: string,
): Promise<ApiResponse<ApiJobDetail>> {
  try {
    const response = await api({ path: `/employer/jobs/${jobId}/preview` });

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

/** Posts a job for the logged in employer's school, as a draft unless `status` is open. */
export async function createEmployerJob(
  payload: EmployerJobPayload,
): Promise<ApiResponse<ApiEmployerJob>> {
  try {
    const response = await api({
      path: "/employer/jobs",
      method: RequestMethod.POST,
      body: payload,
    });

    return {
      ...response,
      data: response?.data
        ? employerJobApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateEmployerJob(
  jobId: string,
  payload: EmployerJobPayload,
): Promise<ApiResponse<ApiEmployerJob>> {
  try {
    const response = await api({
      path: `/employer/jobs/${jobId}`,
      method: RequestMethod.PUT,
      body: payload,
    });

    return {
      ...response,
      data: response?.data
        ? employerJobApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createJobScreeningQuestion(
  jobId: string,
  payload: JobScreeningQuestionPayload,
): Promise<ApiResponse<ApiJobScreeningQuestion>> {
  try {
    const response = await api({
      path: "/job-screening-questions",
      method: RequestMethod.POST,
      body: { ...payload, jobId },
    });

    return {
      ...response,
      data: response?.data
        ? jobScreeningQuestionApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Replaces a question's values, options and ideal answers. */
export async function updateJobScreeningQuestion(
  jobScreeningQuestionId: string,
  payload: JobScreeningQuestionPayload,
): Promise<ApiResponse<ApiJobScreeningQuestion>> {
  try {
    const response = await api({
      path: `/job-screening-questions/${jobScreeningQuestionId}`,
      method: RequestMethod.PUT,
      body: payload,
    });

    return {
      ...response,
      data: response?.data
        ? jobScreeningQuestionApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteJobScreeningQuestion(
  jobScreeningQuestionId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/job-screening-questions/${jobScreeningQuestionId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

/** Adds questions to a job in one transaction; the response keeps the payload order. */
export async function createJobScreeningQuestions(
  payload: CreateJobScreeningQuestionsPayload,
): Promise<ApiPaginationResponse<ApiJobScreeningQuestion[]>> {
  try {
    const response = await api({
      path: "/job-screening-questions/bulk",
      method: RequestMethod.POST,
      body: payload,
    });

    return {
      ...response,
      data: response?.data
        ? jobScreeningQuestionListApiSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Deletes every question or none of them. */
export async function deleteJobScreeningQuestions(
  payload: DeleteJobScreeningQuestionsPayload,
): Promise<ApiResponse> {
  try {
    return await api({
      path: "/job-screening-questions/bulk",
      method: RequestMethod.DELETE,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

/** Active job profile templates an employer can start a description from. */
export async function getJobProfileTemplates(
  query?: JobProfileTemplateQueryParams,
): Promise<ApiPaginationResponse<ApiJobProfileTemplate[]>> {
  try {
    const response = await api({ path: "/job-profile-templates", query });

    return {
      ...response,
      data: response?.data
        ? jobProfileTemplateListApiSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Active screening question categories an employer can filter by. */
export async function getScreeningQuestionCategories(
  query?: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiScreeningQuestionCategory[]>> {
  try {
    const response = await api({
      path: "/screening-question-categories",
      query,
    });

    return {
      ...response,
      data: response?.data
        ? screeningQuestionCategoryListApiSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Active screening questions an employer can add to a job. */
export async function getSuggestedScreeningQuestions(
  query?: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiSuggestedScreeningQuestion[]>> {
  try {
    const response = await api({ path: "/screening-questions", query });

    return {
      ...response,
      data: response?.data
        ? suggestedScreeningQuestionListApiSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** A job profile's active screening questions, with their ideal answers. */
export async function getJobProfileScreeningQuestions(
  query?: JobProfileTemplateQueryParams,
): Promise<ApiPaginationResponse<ApiJobProfileScreeningQuestion[]>> {
  try {
    const response = await api({
      path: "/job-profile-screening-questions",
      query,
    });

    return {
      ...response,
      data: response?.data
        ? jobProfileScreeningQuestionListApiSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Active job benefit templates an employer can start the benefits from. */
export async function getJobBenefitTemplates(
  query?: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiJobBenefitTemplate[]>> {
  try {
    const response = await api({ path: "/job-benefit-templates", query });

    return {
      ...response,
      data: response?.data
        ? jobBenefitTemplateListApiSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
