import type { z } from "zod";

import {
  CANDIDATE_CERTIFICATIONS_API_PATH,
  CANDIDATE_EDUCATIONS_API_PATH,
  CANDIDATE_EXPERIENCES_API_PATH,
  CANDIDATE_PROFILE_API_PATH,
  CANDIDATE_PROFILE_PHOTO_FIELD_NAME,
} from "@/lib/constants";
import {
  ApiApplicantEmploymentHistory,
  ApiCandidateCertification,
  ApiCandidateEducation,
  ApiCandidateProfile,
  applicantEmploymentHistoryApiSchema,
  candidateCertificationApiSchema,
  candidateEducationApiSchema,
  candidateProfileApiSchema,
} from "@/lib/schemas";
import {
  CandidateCertificationPayload,
  CandidateEducationPayload,
  CandidateExperiencePayload,
  RequestMethod,
  UpdateCandidateProfilePayload,
} from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { api } from "./common/request";

/** Sends a profile write and parses the saved record. A JSON PUT keeps its `null`s, which clear fields. */
async function saveCandidateProfileRecord<TData>(
  path: string,
  method: RequestMethod.POST | RequestMethod.PUT,
  payload: Record<string, unknown> | FormData,
  schema: z.ZodType<TData>,
): Promise<ApiResponse<TData>> {
  try {
    const response: ApiResponse<unknown> = await api({
      path,
      method,
      body: payload,
      keepNullValues: method === RequestMethod.PUT,
    });

    return {
      ...response,
      data: response.data == null ? undefined : schema.parse(response.data),
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export function updateCandidateProfile(
  payload: UpdateCandidateProfilePayload,
): Promise<ApiResponse<ApiCandidateProfile>> {
  return saveCandidateProfileRecord(
    CANDIDATE_PROFILE_API_PATH,
    RequestMethod.PUT,
    payload,
    candidateProfileApiSchema,
  );
}

export function updateCandidateProfilePhoto(
  photo: File,
): Promise<ApiResponse<ApiCandidateProfile>> {
  const formData = new FormData();
  formData.append(CANDIDATE_PROFILE_PHOTO_FIELD_NAME, photo);

  return saveCandidateProfileRecord(
    CANDIDATE_PROFILE_API_PATH,
    RequestMethod.PUT,
    formData,
    candidateProfileApiSchema,
  );
}

export function createCandidateEducation(
  payload: CandidateEducationPayload,
): Promise<ApiResponse<ApiCandidateEducation>> {
  return saveCandidateProfileRecord(
    CANDIDATE_EDUCATIONS_API_PATH,
    RequestMethod.POST,
    payload,
    candidateEducationApiSchema,
  );
}

export function updateCandidateEducation(
  contactEducationId: string,
  payload: CandidateEducationPayload,
): Promise<ApiResponse<ApiCandidateEducation>> {
  return saveCandidateProfileRecord(
    `${CANDIDATE_EDUCATIONS_API_PATH}/${contactEducationId}`,
    RequestMethod.PUT,
    payload,
    candidateEducationApiSchema,
  );
}

export function createCandidateCertification(
  payload: CandidateCertificationPayload,
): Promise<ApiResponse<ApiCandidateCertification>> {
  return saveCandidateProfileRecord(
    CANDIDATE_CERTIFICATIONS_API_PATH,
    RequestMethod.POST,
    payload,
    candidateCertificationApiSchema,
  );
}

export function updateCandidateCertification(
  contactCertificationId: string,
  payload: CandidateCertificationPayload,
): Promise<ApiResponse<ApiCandidateCertification>> {
  return saveCandidateProfileRecord(
    `${CANDIDATE_CERTIFICATIONS_API_PATH}/${contactCertificationId}`,
    RequestMethod.PUT,
    payload,
    candidateCertificationApiSchema,
  );
}

export function createCandidateExperience(
  payload: CandidateExperiencePayload,
): Promise<ApiResponse<ApiApplicantEmploymentHistory>> {
  return saveCandidateProfileRecord(
    CANDIDATE_EXPERIENCES_API_PATH,
    RequestMethod.POST,
    payload,
    applicantEmploymentHistoryApiSchema,
  );
}

export function updateCandidateExperience(
  contactEmploymentHistoryId: string,
  payload: CandidateExperiencePayload,
): Promise<ApiResponse<ApiApplicantEmploymentHistory>> {
  return saveCandidateProfileRecord(
    `${CANDIDATE_EXPERIENCES_API_PATH}/${contactEmploymentHistoryId}`,
    RequestMethod.PUT,
    payload,
    applicantEmploymentHistoryApiSchema,
  );
}
