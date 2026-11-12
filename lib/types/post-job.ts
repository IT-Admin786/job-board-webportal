import type { JobAddress, JobCompensation, JobDetails } from "@/lib/schemas";
import type { SelectOption } from "./common-components";

export enum JobLocationSourceEnum {
  SCHOOL = "school",
  CUSTOM = "custom",
}

export enum PostJobStepEnum {
  DETAILS = 1,
  COMPENSATION = 2,
  DESCRIPTION = 3,
  SCREENING = 4,
  REVIEW = 5,
}

export enum JobScreeningQuestionTemplateEnum {
  WORK_AUTHORIZATION = "work_authorization",
  YEARS_OF_EXPERIENCE = "years_of_experience",
  EDUCATION_LEVEL = "education_level",
  BACKGROUND_CHECK = "background_check",
  DRIVERS_LICENSE = "drivers_license",
  LANGUAGE_PROFICIENCY = "language_proficiency",
  CERTIFICATION = "certification",
  CUSTOM = "custom",
}

export enum JobScreeningResponseTypeEnum {
  YES_NO = "yes_no",
  NUMERIC = "numeric",
  RADIO = "radio",
  CHECKBOX = "checkbox",
}

export enum JobScreeningYesNoAnswerEnum {
  YES = "yes",
  NO = "no",
}

export enum JobScreeningNumericMatchEnum {
  MINIMUM = "minimum",
  RANGE = "range",
}

/** Answer input types the backend stores a screening question with. */
export enum JobScreeningQuestionInputTypeEnum {
  BOOLEAN = "boolean",
  DATE = "date",
  NUMERIC = "numeric",
  RADIO = "radio",
  CHECKBOX = "checkbox",
}

export interface ChoiceCardOption<T extends string> {
  value: T;
  label: string;
  description?: string;
}

export interface JobScreeningQuestionModalStep {
  label: string;
  title: string;
  description: string;
  customDescription?: string;
  isDescriptionInTooltip?: boolean;
  isCustomDescriptionInTooltip?: boolean;
}

export interface JobScreeningOptionPayload {
  value: string;
  label: string;
}

export interface JobScreeningIdealAnswerPayload {
  idealAnswer: string;
}

/** Body of POST /employer/schools. */
export interface NewSchoolPayload extends Record<string, unknown> {
  name: string;
  districtId: string;
  address: Record<string, unknown>;
}

/** Body of POST/PUT /job-screening-questions. */
export interface JobScreeningQuestionPayload extends Record<string, unknown> {
  question: string;
  questionInputType: JobScreeningQuestionInputTypeEnum;
  dealBreaker: boolean;
  isRequired: boolean;
  options?: JobScreeningOptionPayload[];
  idealAnswers?: JobScreeningIdealAnswerPayload[];
  minValue?: number | null;
  maxValue?: number | null;
}

export enum JobProfileTemplateTypeEnum {
  DESCRIPTION = "description",
  RESPONSIBILITIES = "responsibilities",
  REQUIREMENTS = "requirements",
  PREFERRED_QUALIFICATIONS = "preferred_qualifications",
}

/** Job fields a template can hold as placeholder chips, by `data-field-path`. */
export type JobTemplatePlaceholderField =
  | "title"
  | "status"
  | "category"
  | "school"
  | "address"
  | "postedOn"
  | "expiresAt"
  | "noOfPositions"
  | "contractType"
  | "minPay"
  | "maxPay"
  | "expectedHours"
  | "showPayBy"
  | "paymentCycle";

export type JobTemplatePlaceholderValues = Partial<
  Record<JobTemplatePlaceholderField, string>
>;

/** A job profile or benefit template offered beside a description editor. */
export interface JobTemplateOption extends SelectOption {
  value: string;
  description: string;
  content: string;
}

/** What the wizard knows about the job when a template is applied. */
export interface JobTemplateSource {
  details: JobDetails;
  compensation: JobCompensation;
  expectedHours?: number | null;
  categoryLabel?: string;
  profileLabel?: string;
  schoolName?: string;
  schoolAddress?: JobAddress | null;
}

export type JobProfileTemplateQueryParams = BaseApiQueryParams & {
  jobProfileId?: string;
  type?: JobProfileTemplateTypeEnum;
};
