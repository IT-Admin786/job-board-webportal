import {
  CircleCheck,
  CircleDot,
  Hash,
  SquareCheck,
  type LucideIcon,
} from "lucide-react";

import {
  ChoiceCardOption,
  JobBenefitEnum,
  JobBenefitsFrame,
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
  JobScreeningQuestionTemplateEnum,
  JobScreeningResponseTypeEnum,
  JobScreeningYesNoAnswerEnum,
  JobShowPayByEnum,
  PostJobStepEnum,
  SelectOption,
} from "@/lib/types";
import { formatEnumKey, getEnumEntries, getEnumLabel } from "@/lib/utils/enum";

export const POST_JOB_STEP_COUNT = getEnumEntries(PostJobStepEnum).length;

export const JOB_CONTRACT_TYPE_OPTIONS: SelectOption[] = getEnumEntries(
  JobContractTypeEnum,
).map(([key, value]) => ({ value, label: formatEnumKey(key) }));

export const JOB_LOCATION_TYPE_OPTIONS: ChoiceCardOption<JobLocationTypeEnum>[] =
  [
    {
      value: JobLocationTypeEnum.ON_SITE,
      label: getEnumLabel(JobLocationTypeEnum, JobLocationTypeEnum.ON_SITE),
      description: "Works at the job location every day.",
    },
    {
      value: JobLocationTypeEnum.HYBRID,
      label: getEnumLabel(JobLocationTypeEnum, JobLocationTypeEnum.HYBRID),
      description: "Splits time between the job location and home.",
    },
    {
      value: JobLocationTypeEnum.REMOTE,
      label: getEnumLabel(JobLocationTypeEnum, JobLocationTypeEnum.REMOTE),
      description: "Works from home or anywhere else.",
    },
  ];

/** The backend accepts every pay cycle except "annually". */
export const JOB_PAYMENT_CYCLE_OPTIONS: SelectOption[] = [
  JobPayCycleEnum.HOURLY,
  JobPayCycleEnum.DAILY,
  JobPayCycleEnum.WEEKLY,
  JobPayCycleEnum.MONTHLY,
  JobPayCycleEnum.YEARLY,
].map((value) => ({ value, label: getEnumLabel(JobPayCycleEnum, value) }));

export const JOB_SHOW_PAY_BY_OPTIONS: ChoiceCardOption<JobShowPayByEnum>[] = [
  {
    value: JobShowPayByEnum.ANNUALLY,
    label: getEnumLabel(JobShowPayByEnum, JobShowPayByEnum.ANNUALLY),
    description: "Show the pay as a yearly amount.",
  },
  {
    value: JobShowPayByEnum.HOURLY,
    label: getEnumLabel(JobShowPayByEnum, JobShowPayByEnum.HOURLY),
    description: "Show the pay as an hourly rate.",
  },
];

export const JOB_SHOW_PAY_BY_SUFFIX: Record<JobShowPayByEnum, string> = {
  [JobShowPayByEnum.ANNUALLY]: "/year",
  [JobShowPayByEnum.HOURLY]: "/hour",
};

export const JOB_TITLE_MIN_LENGTH = 2;
export const JOB_TITLE_MAX_LENGTH = 100;

export const JOB_SCREENING_QUESTION_MAX_LENGTH = 200;

export const JOB_SCREENING_SUGGESTION_PAGE_SIZE = 5;
export const JOB_SCREENING_MIN_OPTIONS = 2;
export const JOB_SCREENING_MAX_OPTIONS = 10;
export const JOB_SCREENING_OPTION_MAX_LENGTH = 100;

export const JOB_SCREENING_QUESTION_TEMPLATE_LABELS: Record<
  JobScreeningQuestionTemplateEnum,
  string
> = {
  [JobScreeningQuestionTemplateEnum.WORK_AUTHORIZATION]: "Work Authorization",
  [JobScreeningQuestionTemplateEnum.YEARS_OF_EXPERIENCE]: "Years of Experience",
  [JobScreeningQuestionTemplateEnum.EDUCATION_LEVEL]: "Education Level",
  [JobScreeningQuestionTemplateEnum.BACKGROUND_CHECK]: "Background Check",
  [JobScreeningQuestionTemplateEnum.DRIVERS_LICENSE]: "Driver's License",
  [JobScreeningQuestionTemplateEnum.LANGUAGE_PROFICIENCY]:
    "Language Proficiency",
  [JobScreeningQuestionTemplateEnum.CERTIFICATION]: "Certification / License",
  [JobScreeningQuestionTemplateEnum.CUSTOM]: "Custom Question",
};

export const JOB_SCREENING_RESPONSE_TYPE_LABELS: Record<
  JobScreeningResponseTypeEnum,
  string
> = {
  [JobScreeningResponseTypeEnum.YES_NO]: "Yes / No",
  [JobScreeningResponseTypeEnum.NUMERIC]: "Numeric",
  [JobScreeningResponseTypeEnum.RADIO]: "Choices (Single Select)",
  [JobScreeningResponseTypeEnum.CHECKBOX]: "Choices (Multi Select)",
};

export const JOB_SCREENING_RESPONSE_TYPE_ICONS: Record<
  JobScreeningResponseTypeEnum,
  LucideIcon
> = {
  [JobScreeningResponseTypeEnum.YES_NO]: CircleCheck,
  [JobScreeningResponseTypeEnum.NUMERIC]: Hash,
  [JobScreeningResponseTypeEnum.RADIO]: CircleDot,
  [JobScreeningResponseTypeEnum.CHECKBOX]: SquareCheck,
};

const JOB_SCREENING_RESPONSE_TYPE_DESCRIPTIONS: Record<
  JobScreeningResponseTypeEnum,
  string
> = {
  [JobScreeningResponseTypeEnum.YES_NO]: "e.g. valid license",
  [JobScreeningResponseTypeEnum.NUMERIC]: "e.g. years of experience",
  [JobScreeningResponseTypeEnum.RADIO]: "e.g. highest degree",
  [JobScreeningResponseTypeEnum.CHECKBOX]: "e.g. subjects taught",
};

export const JOB_SCREENING_RESPONSE_TYPE_OPTIONS: ChoiceCardOption<JobScreeningResponseTypeEnum>[] =
  Object.values(JobScreeningResponseTypeEnum).map((value) => ({
    value,
    label: JOB_SCREENING_RESPONSE_TYPE_LABELS[value],
    description: JOB_SCREENING_RESPONSE_TYPE_DESCRIPTIONS[value],
  }));

export const JOB_SCREENING_YES_NO_ANSWER_OPTIONS: ChoiceCardOption<JobScreeningYesNoAnswerEnum>[] =
  [
    { value: JobScreeningYesNoAnswerEnum.YES, label: "Yes" },
    { value: JobScreeningYesNoAnswerEnum.NO, label: "No" },
  ];

export const JOB_SCREENING_EDUCATION_LEVEL_OPTIONS = [
  "High School Diploma",
  "Associate's Degree",
  "Bachelor's Degree",
  "Master's Degree",
  "Doctorate",
];

export const JOB_SCREENING_LANGUAGE_PROFICIENCY_OPTIONS = [
  "Basic",
  "Conversational",
  "Professional",
  "Fluent",
  "Native",
];

export const JOB_SCREENING_CERTIFICATION_OPTIONS = [
  "None",
  "Provisional / Initial",
  "Standard / Professional",
  "Advanced / Master",
];

export const JOB_SCREENING_OPTION_RESPONSE_TYPES = [
  JobScreeningResponseTypeEnum.RADIO,
  JobScreeningResponseTypeEnum.CHECKBOX,
];

/** Enough to list every active template for a job profile in one request. */
export const JOB_TEMPLATE_LIMIT = 100;

export const JOB_BENEFITS_HEADING = "Benefits";

export const JOB_BENEFIT_LABELS: Record<JobBenefitEnum, string> = {
  [JobBenefitEnum.HEALTH_INSURANCE]: "Health Insurance",
  [JobBenefitEnum.DENTAL_INSURANCE]: "Dental Insurance",
  [JobBenefitEnum.VISION_INSURANCE]: "Vision Insurance",
  [JobBenefitEnum.LIFE_INSURANCE]: "Life Insurance",
  [JobBenefitEnum.DISABILITY_INSURANCE]: "Disability Insurance",
  [JobBenefitEnum.PENSION_PLAN]: "Pension Plan (STRS / PERS)",
  [JobBenefitEnum.RETIREMENT_SAVINGS_PLAN]: "403(b) / 457(b) Retirement Plan",
  [JobBenefitEnum.PAID_TIME_OFF]: "Paid Time Off",
  [JobBenefitEnum.PAID_SICK_LEAVE]: "Paid Sick Leave",
  [JobBenefitEnum.PAID_SCHOOL_HOLIDAYS]: "Paid School Holidays",
  [JobBenefitEnum.SUMMERS_OFF]: "Summers Off",
  [JobBenefitEnum.PARENTAL_LEAVE]: "Parental Leave",
  [JobBenefitEnum.PROFESSIONAL_DEVELOPMENT]: "Professional Development",
  [JobBenefitEnum.TUITION_REIMBURSEMENT]: "Tuition Reimbursement",
  [JobBenefitEnum.CERTIFICATION_REIMBURSEMENT]:
    "Credential & License Reimbursement",
  [JobBenefitEnum.LOAN_FORGIVENESS]: "Student Loan Forgiveness Eligibility",
  [JobBenefitEnum.MENTORSHIP_PROGRAM]: "New Teacher Mentorship",
  [JobBenefitEnum.CLASSROOM_SUPPLY_STIPEND]: "Classroom Supply Stipend",
  [JobBenefitEnum.TECHNOLOGY_PROVIDED]: "Laptop & Classroom Technology",
  [JobBenefitEnum.TRAVEL_ALLOWANCE]: "Travel Allowance",
  [JobBenefitEnum.MILEAGE_REIMBURSEMENT]: "Mileage Reimbursement",
  [JobBenefitEnum.RELOCATION_ASSISTANCE]: "Relocation Assistance",
  [JobBenefitEnum.SIGNING_BONUS]: "Signing Bonus",
  [JobBenefitEnum.RETENTION_BONUS]: "Retention Bonus",
  [JobBenefitEnum.EMPLOYEE_ASSISTANCE_PROGRAM]: "Employee Assistance Program",
  [JobBenefitEnum.CHILDCARE_ASSISTANCE]: "Childcare Assistance",
  [JobBenefitEnum.FREE_MEALS]: "Free School Meals",
  [JobBenefitEnum.WELLNESS_PROGRAM]: "Wellness Program",
};

const JOB_TITLE_CHIP =
  '<span data-field-path="title" data-field-label="Job Title">Job Title</span>';

/** One is picked at random to introduce and close the benefits list. */
export const JOB_BENEFITS_FRAMES: JobBenefitsFrame[] = [
  {
    header: `<p>We take care of the educators who take care of our students. As our ${JOB_TITLE_CHIP}, you'll enjoy:</p>`,
    footer:
      "<p>If you're passionate about helping every learner grow, we'd love to hear from you. Apply today and help build a classroom where every student thrives.</p>",
  },
  {
    header:
      "<p>Great teaching starts with a team that feels supported. Here's what we offer to help you do your best work:</p>",
    footer:
      "<p>Bring your curiosity, compassion and love of learning. Submit your application and take the next step in your teaching career with us.</p>",
  },
  {
    header: `<p>You give your best to students every day, and we give back. Joining us as a ${JOB_TITLE_CHIP} comes with:</p>`,
    footer:
      "<p>We value educators who collaborate, reflect and keep growing. If that sounds like you, apply now; we can't wait to meet you.</p>",
  },
  {
    header:
      "<p>Happy, healthy educators make for thriving classrooms. That's why our staff receive:</p>",
    footer:
      "<p>Join a school community that supports its staff as much as its students. Apply today and help us make learning meaningful for every child.</p>",
  },
  {
    header:
      "<p>We believe in investing in the people who shape young minds. Your benefits include:</p>",
    footer:
      "<p>If you're ready to make an impact in and beyond the classroom, we'd love to have you on our team. Apply now to get started.</p>",
  },
];

export const PAY_AMOUNT_PREFIX = "$";
