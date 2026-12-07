import type {
  JobAddress,
  JobCompensation,
  JobDetails,
  JobScreeningQuestion,
} from "@/lib/schemas";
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
  YES_NO = "boolean",
  NUMERIC = "numeric",
  RADIO = "radio",
  CHECKBOX = "checkbox",
}

export enum JobScreeningYesNoAnswerEnum {
  YES = "yes",
  NO = "no",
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
  screeningQuestionId?: string;
  question: string;
  questionInputType: JobScreeningQuestionInputTypeEnum;
  dealBreaker: boolean;
  isRequired: boolean;
  options?: JobScreeningOptionPayload[];
  idealAnswers?: JobScreeningIdealAnswerPayload[];
  minValue?: number | null;
  maxValue?: number | null;
}

/** Body of PUT /job-screening-questions/job-profile. */
export interface ReplaceJobProfileScreeningQuestionsPayload extends Record<
  string,
  unknown
> {
  jobId: string;
  jobProfileId: string;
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

/** A job profile or benefit template the wizard drafts the description from. */
export interface JobTemplateOption extends SelectOption {
  value: string;
  description: string;
  content: string;
}

export enum JobBenefitEnum {
  HEALTH_INSURANCE = "health_insurance",
  DENTAL_INSURANCE = "dental_insurance",
  VISION_INSURANCE = "vision_insurance",
  LIFE_INSURANCE = "life_insurance",
  DISABILITY_INSURANCE = "disability_insurance",
  PENSION_PLAN = "pension_plan",
  RETIREMENT_SAVINGS_PLAN = "retirement_savings_plan",
  PAID_TIME_OFF = "paid_time_off",
  PAID_SICK_LEAVE = "paid_sick_leave",
  PAID_SCHOOL_HOLIDAYS = "paid_school_holidays",
  SUMMERS_OFF = "summers_off",
  PARENTAL_LEAVE = "parental_leave",
  PROFESSIONAL_DEVELOPMENT = "professional_development",
  TUITION_REIMBURSEMENT = "tuition_reimbursement",
  CERTIFICATION_REIMBURSEMENT = "certification_reimbursement",
  LOAN_FORGIVENESS = "loan_forgiveness",
  MENTORSHIP_PROGRAM = "mentorship_program",
  CLASSROOM_SUPPLY_STIPEND = "classroom_supply_stipend",
  TECHNOLOGY_PROVIDED = "technology_provided",
  TRAVEL_ALLOWANCE = "travel_allowance",
  MILEAGE_REIMBURSEMENT = "mileage_reimbursement",
  RELOCATION_ASSISTANCE = "relocation_assistance",
  SIGNING_BONUS = "signing_bonus",
  RETENTION_BONUS = "retention_bonus",
  EMPLOYEE_ASSISTANCE_PROGRAM = "employee_assistance_program",
  CHILDCARE_ASSISTANCE = "childcare_assistance",
  FREE_MEALS = "free_meals",
  WELLNESS_PROGRAM = "wellness_program",
}

/** Lines introducing and closing the benefits list in a drafted description. */
export interface JobBenefitsFrame {
  header: string;
  footer: string;
}

/** What a drafted job description was written with. */
export interface JobDescriptionDraft {
  benefits: JobBenefitEnum[];
  jobProfileId: string;
}

/** The job and job profile screening questions were drafted for. */
export interface JobScreeningQuestionsDraft {
  jobId: string;
  jobProfileId: string;
}

/** What the wizard knows about the job when a template is applied. */
export interface JobTemplateSource {
  details: JobDetails;
  compensation: JobCompensation;
  categoryLabel?: string;
  profileLabel?: string;
  schoolName?: string;
  schoolAddress?: JobAddress | null;
}

export type JobProfileTemplateQueryParams = BaseApiQueryParams & {
  jobProfileId?: string;
};

export type ScreeningQuestionQueryParams = BaseApiQueryParams & {
  screeningQuestionCategoryId?: string;
};

/** A suggested screening question, ready to add. */
export interface SuggestedJobScreeningQuestion {
  screeningQuestionId: string;
  question: JobScreeningQuestion;
}
