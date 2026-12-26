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
import { saveProfileRecord } from "./common/profile-record";

export function updateCandidateProfile(
  payload: UpdateCandidateProfilePayload,
): Promise<ApiResponse<ApiCandidateProfile>> {
  return saveProfileRecord(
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

  return saveProfileRecord(
    CANDIDATE_PROFILE_API_PATH,
    RequestMethod.PUT,
    formData,
    candidateProfileApiSchema,
  );
}

export function createCandidateEducation(
  payload: CandidateEducationPayload,
): Promise<ApiResponse<ApiCandidateEducation>> {
  return saveProfileRecord(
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
  return saveProfileRecord(
    `${CANDIDATE_EDUCATIONS_API_PATH}/${contactEducationId}`,
    RequestMethod.PUT,
    payload,
    candidateEducationApiSchema,
  );
}

export function createCandidateCertification(
  payload: CandidateCertificationPayload,
): Promise<ApiResponse<ApiCandidateCertification>> {
  return saveProfileRecord(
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
  return saveProfileRecord(
    `${CANDIDATE_CERTIFICATIONS_API_PATH}/${contactCertificationId}`,
    RequestMethod.PUT,
    payload,
    candidateCertificationApiSchema,
  );
}

export function createCandidateExperience(
  payload: CandidateExperiencePayload,
): Promise<ApiResponse<ApiApplicantEmploymentHistory>> {
  return saveProfileRecord(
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
  return saveProfileRecord(
    `${CANDIDATE_EXPERIENCES_API_PATH}/${contactEmploymentHistoryId}`,
    RequestMethod.PUT,
    payload,
    applicantEmploymentHistoryApiSchema,
  );
}
