import { Address } from "@/lib/schemas";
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
  onChange: (value: Address | undefined) => void,
  location: LocationSelectOption | null,
) => void;

export interface SavedJobApplication {
  jobApplicationId: string;
  appliedAt?: string | null;
  /** A guest's application stays a draft until it is submitted after OTP login. */
  status?: JobApplicationStatusEnum | null;
  /** Only for guests: required to update the application, valid for 20 minutes. */
  token?: string;
}

/** Response data of the guest POST /job-applications. */
export interface GuestSavedJobApplication {
  application: SavedJobApplication;
  token: string;
}

/** Body of POST /job-application-question-answers. A checkbox question takes one per checked option. */
export interface JobApplicationQuestionAnswerPayload extends Record<
  string,
  unknown
> {
  jobApplicationId: string;
  jobScreeningQuestionId: string;
  answerLabel: string;
  answerValue: string;
}

/** Body of POST /job-application-question-answers/bulk. */
export interface JobApplicationQuestionAnswersPayload extends Record<
  string,
  unknown
> {
  jobApplicationId: string;
  answers: Pick<
    JobApplicationQuestionAnswerPayload,
    "jobScreeningQuestionId" | "answerLabel" | "answerValue"
  >[];
}
