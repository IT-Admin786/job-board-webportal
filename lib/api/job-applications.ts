import {
  JobApplication,
  UploadResumeData,
  uploadResumeDataSchema,
} from "@/lib/schemas";
import { RequestMethod } from "@/lib/types";
import { SavedJobApplication } from "@/lib/types/job-application";
import { handleApiError, toFormData } from "@/lib/utils";
import { api } from "./common/request";

export type SaveJobApplicationPayload = JobApplication & {
  jobId: string;
};

export async function saveJobApplication(
  payload: SaveJobApplicationPayload,
): Promise<ApiResponse<SavedJobApplication>> {
  try {
    const response = await api<FormData>({
      path: "/job-applications",
      method: RequestMethod.POST,
      body: toFormData(payload),
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateJobApplication(
  jobApplicationId: string,
  payload: Partial<SaveJobApplicationPayload>,
): Promise<ApiResponse<SavedJobApplication>> {
  try {
    const response = await api<FormData>({
      path: `/job-applications/${jobApplicationId}`,
      method: RequestMethod.PUT,
      body: toFormData(payload),
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function uploadResume(
  payload?: FormData,
): Promise<ApiResponse<UploadResumeData>> {
  try {
    const response = await api<FormData>({
      path: "/job-applications/resume",
      method: RequestMethod.POST,
      body: payload,
    });

    return {
      ...response,
      data: response?.data
        ? uploadResumeDataSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
