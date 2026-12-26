import {
  CANDIDATE_JOB_APPLICATIONS_API_PATH,
  GUEST_JOB_APPLICATIONS_API_PATH,
} from "@/lib/constants/job-applications";
import {
  guestSavedJobApplicationSchema,
  JobApplication,
  UploadResumeData,
  uploadResumeDataSchema,
} from "@/lib/schemas";
import { RequestMethod } from "@/lib/types";
import {
  JobApplicationScreeningAnswersPayload,
  SavedJobApplication,
} from "@/lib/types/job-application";
import {
  getJobApplicationDocumentPayload,
  handleApiError,
  toFormData,
} from "@/lib/utils";
import { api } from "./common/request";

export type SaveJobApplicationPayload = JobApplication & {
  jobId: string;
};

const getJobApplicationFormData = ({
  resume,
  coverLetter,
  ...payload
}: Partial<SaveJobApplicationPayload> & { token?: string }) =>
  toFormData({
    ...payload,
    ...getJobApplicationDocumentPayload({ resume, coverLetter }),
  });

const getJobApplicationsPath = (isCandidate: boolean) =>
  isCandidate
    ? CANDIDATE_JOB_APPLICATIONS_API_PATH
    : GUEST_JOB_APPLICATIONS_API_PATH;

/** Guests get a token back, which they need to update the application. */
export async function saveJobApplication(
  payload: SaveJobApplicationPayload,
  isCandidate: boolean,
): Promise<ApiResponse<SavedJobApplication>> {
  try {
    const response = await api<FormData>({
      path: getJobApplicationsPath(isCandidate),
      method: RequestMethod.POST,
      body: getJobApplicationFormData(payload),
    });

    if (isCandidate) {
      return response;
    }

    const data = guestSavedJobApplicationSchema.nullish().parse(response?.data);

    return {
      ...response,
      data:
        data != null ? { ...data.application, token: data.token } : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/**
 * Logged-in candidates update their own applications. Guests update theirs
 * with the token returned when the application was saved.
 */
export async function updateJobApplication(
  jobApplicationId: string,
  payload: Partial<SaveJobApplicationPayload>,
  isCandidate: boolean,
  token?: string,
): Promise<ApiResponse<SavedJobApplication>> {
  try {
    const response = await api<FormData>({
      path: `${getJobApplicationsPath(isCandidate)}/${jobApplicationId}`,
      method: RequestMethod.PUT,
      body: getJobApplicationFormData(
        isCandidate ? payload : { ...payload, token },
      ),
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

/**
 * Submits one of the logged-in candidate's drafts, such as one saved as a
 * guest. A job with screening questions is submitted by saving its answers
 * instead.
 */
export async function submitCandidateJobApplication(
  jobApplicationId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `${CANDIDATE_JOB_APPLICATIONS_API_PATH}/${jobApplicationId}/submit`,
      method: RequestMethod.POST,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function uploadResume(
  payload: FormData,
  isCandidate: boolean,
): Promise<ApiResponse<UploadResumeData>> {
  try {
    const response = await api<FormData>({
      path: `${getJobApplicationsPath(isCandidate)}/resume`,
      method: RequestMethod.POST,
      body: payload,
    });

    return {
      ...response,
      data:
        response?.data != null
          ? uploadResumeDataSchema.parse(response.data)
          : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/**
 * Saves the answers and submits the application, so it needs the candidate's
 * session. Takes an empty list when every optional question is skipped.
 */
export async function submitJobApplicationScreeningAnswers(
  jobApplicationId: string,
  payload: JobApplicationScreeningAnswersPayload,
): Promise<ApiResponse> {
  try {
    return await api<JobApplicationScreeningAnswersPayload>({
      path: `${CANDIDATE_JOB_APPLICATIONS_API_PATH}/${jobApplicationId}/screening-answers`,
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
