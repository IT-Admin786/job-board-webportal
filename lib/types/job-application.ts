import { JobApplicationAddress } from "@/lib/schemas";
import { LocationSelectOption } from "./common-components";

export enum JobApplicationStepEnum {
  DETAILS = 1,
  SCREENING = 2,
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

export type OnLocationChangeFunction = (
  onChange: (value: JobApplicationAddress | undefined) => void,
  location: LocationSelectOption | null,
) => void;

export interface SavedJobApplication {
  jobApplicationId: string;
  appliedAt?: string | null;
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
