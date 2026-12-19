import {
  ApiApplicant,
  ApiApplicantActivity,
  ApiApplicantDetails,
  ApiApplicantFilterCounts,
  ApiApplicantLocation,
  ApiApplicantNote,
  ApiApplicantWithDocuments,
  ApiScreeningAnswer,
  applicantActivityListApiSchema,
  applicantDetailsApiSchema,
  applicantFilterCountsApiSchema,
  applicantListApiSchema,
  applicantLocationListApiSchema,
  applicantNoteListApiSchema,
  applicantWithDocumentsListApiSchema,
  screeningAnswerApiSchema,
} from "@/lib/schemas";
import {
  ApplicantActivitiesQueryParams,
  ApplicantDocumentsQueryParams,
  ApplicantFilterCountsQueryParams,
  ApplicantNotePayload,
  ApplicantNotesQueryParams,
  ApplicantsQueryParams,
  ApplicantStatusPayload,
  RequestMethod,
} from "@/lib/types";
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
      data:
        response?.data != null
          ? applicantListApiSchema.parse(response.data)
          : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Applicants per filter option; each list counts with every filter but its own. */
export async function getEmployerApplicantFilterCounts(
  query: ApplicantFilterCountsQueryParams,
): Promise<ApiResponse<ApiApplicantFilterCounts>> {
  try {
    const response = await api({
      path: "/employer/jobs/applicants/filter-counts",
      query,
    });

    return {
      ...response,
      data:
        response?.data != null
          ? applicantFilterCountsApiSchema.parse(response.data)
          : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** The location filter's options: the cities of a job's applicants. */
export async function getEmployerApplicantLocations(
  jobId: string,
): Promise<ApiResponse<ApiApplicantLocation[]>> {
  try {
    const response = await api({
      path: "/employer/jobs/applicants/locations",
      query: { jobId },
    });

    return {
      ...response,
      data:
        response?.data != null
          ? applicantLocationListApiSchema.parse(response.data)
          : [],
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
      data:
        response?.data != null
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
      data:
        response?.data != null
          ? screeningAnswerApiSchema.parse(response.data)
          : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Activity history of one application, newest first. */
export async function getEmployerApplicantActivities(
  jobApplicationId: string,
  query?: ApplicantActivitiesQueryParams,
): Promise<ApiPaginationResponse<ApiApplicantActivity[]>> {
  try {
    const response = await api({
      path: `/employer/jobs/applicants/${jobApplicationId}/activities`,
      query,
    });

    return {
      ...response,
      data:
        response?.data != null
          ? applicantActivityListApiSchema.parse(response.data)
          : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Team notes on one application, newest first. */
export async function getEmployerApplicantNotes(
  jobApplicationId: string,
  query?: ApplicantNotesQueryParams,
): Promise<ApiPaginationResponse<ApiApplicantNote[]>> {
  try {
    const response = await api({
      path: `/employer/jobs/applicants/${jobApplicationId}/notes`,
      query,
    });

    return {
      ...response,
      data:
        response?.data != null
          ? applicantNoteListApiSchema.parse(response.data)
          : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createEmployerApplicantNote(
  jobApplicationId: string,
  payload: ApplicantNotePayload,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/employer/jobs/applicants/${jobApplicationId}/notes`,
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

/** Only the note's author can update it. */
export async function updateEmployerApplicantNote(
  jobApplicationId: string,
  jobApplicationNoteId: string,
  payload: ApplicantNotePayload,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/employer/jobs/applicants/${jobApplicationId}/notes/${jobApplicationNoteId}`,
      method: RequestMethod.PUT,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

/** Only the note's author can delete it. */
export async function deleteEmployerApplicantNote(
  jobApplicationId: string,
  jobApplicationNoteId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/employer/jobs/applicants/${jobApplicationId}/notes/${jobApplicationNoteId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

/** Moves an application to another stage; the backend records the activity. */
export async function updateEmployerApplicantStatus(
  jobApplicationId: string,
  payload: ApplicantStatusPayload,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/employer/jobs/applicants/${jobApplicationId}/status`,
      method: RequestMethod.PATCH,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

/** Applicants of the employer's jobs with their resume, cover letter and certifications. */
export async function getEmployerApplicantDocuments(
  query?: ApplicantDocumentsQueryParams,
): Promise<ApiPaginationResponse<ApiApplicantWithDocuments[]>> {
  try {
    const response = await api({
      path: "/employer/jobs/applicants/documents",
      query,
    });

    return {
      ...response,
      data:
        response?.data != null
          ? applicantWithDocumentsListApiSchema.parse(response.data)
          : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
