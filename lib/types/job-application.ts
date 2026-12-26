import { JobApplicationAddress } from "@/lib/schemas";
import { LocationSelectOption } from "./common-components";
import { JobApplicationStatusEnum } from "./job";

export enum JobApplicationStepEnum {
  DETAILS = 1,
  SCREENING = 2,
  SUBMITTED = 3,
}

export enum PreferredContactMethodEnum {
  EMAIL = "email",
  PHONE = "phone",
  BOTH = "both",
}

export enum EducationLevel {
  GRADUATE = "Graduate",
  UNDERGRADUATE = "Undergraduate",
  HIGH_SCHOOL = "High School",
  GED = "GED",
}

export enum ResumeParseStatusEnum {
  UPLOADED = "uploaded",
  PARSE_PENDING = "parse_pending",
  PARSED = "parsed",
  PARSE_FAILED = "parse_failed",
}

export enum VerificationOtpStatusEnum {
  SENDING = "sending",
  SENT = "sent",
  FAILED = "failed",
}

export type OnLocationChangeFunction = (
  onChange: (value: JobApplicationAddress | undefined) => void,
  location: LocationSelectOption | null,
) => void;

export interface SavedJobApplication {
  jobApplicationId: string;
  appliedAt?: Date | string | null;
  /** A guest's application stays a draft until it is submitted after OTP login. */
  status?: JobApplicationStatusEnum | null;
  /** Only for guests: required to update the application, valid for 20 minutes. */
  token?: string;
}

/** One answer of an application. A checkbox question takes one per checked option. */
export interface JobApplicationScreeningAnswerPayload {
  jobScreeningQuestionId: string;
  answerLabel: string;
  answerValue: string;
}

/** Body of POST /candidate/job-applications/:jobApplicationId/screening-answers. */
export interface JobApplicationScreeningAnswersPayload extends Record<
  string,
  unknown
> {
  answers: JobApplicationScreeningAnswerPayload[];
}
