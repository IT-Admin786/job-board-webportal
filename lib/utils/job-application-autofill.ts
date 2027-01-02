import {
  MAX_JOB_APPLICATION_CERTIFICATION_COUNT,
  MAX_JOB_APPLICATION_EDUCATION_COUNT,
  MAX_JOB_APPLICATION_EMPLOYMENT_COUNT,
  SAVED_COVER_LETTER_FALLBACK_NAME,
  SAVED_RESUME_FALLBACK_NAME,
} from "@/lib/constants/job-applications";
import type {
  AddressInput,
  ApiContactDocument,
  ApiJobApplicationAutofill,
  JobApplication,
  JobApplicationInput,
} from "@/lib/schemas";
import { ContactDocumentTypeEnum } from "@/lib/types";
import { hasText } from "./common";

function getAutofillAddress(
  address: ApiJobApplicationAutofill["address"],
): AddressInput | null {
  if (address == null) {
    return null;
  }

  const { location, ...fields } = address;
  const [longitude, latitude] = location?.coordinates ?? [];

  return {
    ...fields,
    latitude: latitude?.toString(),
    longitude: longitude?.toString(),
  };
}

export function getJobApplicationAutofillValues(
  autofill: ApiJobApplicationAutofill,
  documents: ApiContactDocument[],
): Partial<JobApplicationInput> {
  const { resumeUrl, coverLetterDocumentId } = autofill;
  const primaryResume = documents.find(
    ({ type, isPrimary }) =>
      type === ContactDocumentTypeEnum.RESUME && isPrimary,
  );
  const coverLetter = documents.find(
    ({ contactDocumentId }) => contactDocumentId === coverLetterDocumentId,
  );

  return {
    firstName: autofill.firstName ?? "",
    lastName: autofill.lastName ?? "",
    email: autofill.email ?? "",
    primaryMobile: autofill.primaryMobile ?? "",
    linkedinUrl: hasText(autofill.linkedinUrl) ? autofill.linkedinUrl : null,
    gender: autofill.gender ?? null,
    address: getAutofillAddress(autofill.address),
    educations: autofill.educations
      .slice(0, MAX_JOB_APPLICATION_EDUCATION_COUNT)
      .map((education) => ({ ...education, degree: education.degree ?? "" })),
    employmentHistories: autofill.employmentHistories.slice(
      0,
      MAX_JOB_APPLICATION_EMPLOYMENT_COUNT,
    ),
    certifications: autofill.certifications.slice(
      0,
      MAX_JOB_APPLICATION_CERTIFICATION_COUNT,
    ),
    resume: hasText(resumeUrl)
      ? {
          isSaved: true,
          name: primaryResume?.fileName ?? SAVED_RESUME_FALLBACK_NAME,
        }
      : undefined,
    coverLetter: hasText(coverLetterDocumentId)
      ? {
          isSaved: true,
          name: coverLetter?.fileName ?? SAVED_COVER_LETTER_FALLBACK_NAME,
          contactDocumentId: coverLetterDocumentId,
        }
      : null,
  };
}

/** Uploaded files are sent as they are; saved ones are only referenced. */
export function getJobApplicationDocumentPayload({
  resume,
  coverLetter,
}: Partial<Pick<JobApplication, "resume" | "coverLetter">>) {
  return {
    ...(resume instanceof File
      ? { resume }
      : { useProfileResume: resume?.isSaved }),
    ...(coverLetter instanceof File
      ? { coverLetter }
      : { coverLetterDocumentId: coverLetter?.contactDocumentId }),
  };
}
