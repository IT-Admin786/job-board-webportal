import { z } from "zod";

import {
  JOB_SCREENING_CERTIFICATION_OPTIONS,
  JOB_SCREENING_EDUCATION_LEVEL_OPTIONS,
  JOB_SCREENING_LANGUAGE_PROFICIENCY_OPTIONS,
  JOB_SCREENING_MAX_OPTIONS,
  JOB_SCREENING_MIN_OPTIONS,
  JOB_SCREENING_OPTION_MAX_LENGTH,
  JOB_SCREENING_OPTION_RESPONSE_TYPES,
  JOB_SCREENING_QUESTION_MAX_LENGTH,
  JOB_TITLE_MAX_LENGTH,
  JOB_TITLE_MIN_LENGTH,
} from "@/lib/constants";
import { stringSchema, uuidSchema } from "@/lib/schemas/common";
import {
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
  JobProfileTemplateTypeEnum,
  JobScreeningQuestionTemplateEnum,
  JobScreeningResponseTypeEnum,
  JobScreeningYesNoAnswerEnum,
  JobShowPayByEnum,
  JobStatusEnum,
} from "@/lib/types";
import { stripHtml } from "@/lib/utils";

const requiredAddressFields = [
  ["city", "city"],
  ["state", "state"],
  ["zipCode", "ZIP code"],
  ["country", "country"],
] as const;

/** Job location. Filled from the school and locked when the school has one. */
export const jobAddressSchema = z.object({
  addressLine1: z.string(),
  addressLine2: z.string(),
  city: z.string(),
  state: z.string(),
  stateCode: z.string().nullish(),
  zipCode: z.string(),
  country: z.string(),
  countryCode: z.string().nullish(),
  latitude: z.number().nullish(),
  longitude: z.number().nullish(),
});

export type JobAddress = z.infer<typeof jobAddressSchema>;

export const jobAddressDefaultValues: JobAddress = {
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  zipCode: "",
  country: "",
};

export const jobDetailsSchema = z
  .object({
    title: stringSchema({ name: "Job title" })
      .min(1, "Job title is required.")
      .min(
        JOB_TITLE_MIN_LENGTH,
        `Job title must be at least ${JOB_TITLE_MIN_LENGTH} characters.`,
      )
      .max(
        JOB_TITLE_MAX_LENGTH,
        `Job title cannot exceed ${JOB_TITLE_MAX_LENGTH} characters.`,
      ),
    jobProfileId: z.string().nullish(),
    jobCategoryId: z.string().min(1, "Category is required."),
    noOfPositions: z
      .number("Number of openings is invalid.")
      .int()
      .min(1, "There must be at least one opening."),
    locationType: z.enum(JobLocationTypeEnum, "Work model is required."),
    expiresAt: z.string().min(1, "Application deadline is required."),
    urgentlyNeeded: z.boolean(),
    isSchoolAddress: z.boolean(),
    address: jobAddressSchema,
  })
  .superRefine((val, ctx) => {
    if (val.isSchoolAddress) return;

    const missingFields = requiredAddressFields.filter(
      ([field]) => !val.address[field].trim(),
    );

    if (missingFields.length === requiredAddressFields.length) {
      ctx.addIssue({
        code: "custom",
        message: "Job location is required.",
        path: ["address"],
      });
    } else if (missingFields.length) {
      ctx.addIssue({
        code: "custom",
        message: `This location has no ${missingFields
          .map(([, label]) => label)
          .join(", ")}. Pick a more specific one.`,
        path: ["address"],
      });
    }
  });

export type JobDetails = z.infer<typeof jobDetailsSchema>;

export const jobDetailsDefaultValues: JobDetails = {
  title: "",
  jobProfileId: null,
  jobCategoryId: "",
  noOfPositions: 1,
  locationType: JobLocationTypeEnum.ON_SITE,
  expiresAt: "",
  urgentlyNeeded: false,
  isSchoolAddress: false,
  address: jobAddressDefaultValues,
};

const payAmountSchema = z.number().min(0, "Pay cannot be negative.").nullish();

export const jobCompensationSchema = z
  .object({
    contractType: z.enum(JobContractTypeEnum).nullish(),
    paymentCycle: z.enum(JobPayCycleEnum).nullish(),
    showPayBy: z.enum(JobShowPayByEnum).nullish(),
    minPay: payAmountSchema,
    maxPay: payAmountSchema,
    doNotDisclosePay: z.boolean(),
  })
  .superRefine((val, ctx) => {
    if (
      typeof val.minPay === "number" &&
      typeof val.maxPay === "number" &&
      val.minPay > val.maxPay
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Minimum pay cannot be more than maximum pay.",
        path: ["minPay"],
      });
    }
  });

export type JobCompensation = z.infer<typeof jobCompensationSchema>;

export const jobCompensationDefaultValues: JobCompensation = {
  contractType: JobContractTypeEnum.FULL_TIME,
  paymentCycle: JobPayCycleEnum.YEARLY,
  showPayBy: JobShowPayByEnum.ANNUALLY,
  minPay: null,
  maxPay: null,
  doNotDisclosePay: false,
};

export const jobDescriptionSchema = z.object({
  description: z
    .string()
    .refine((html) => stripHtml(html).length > 0, "Description is required."),
  responsibilities: z.string().nullish(),
  requirements: z.string().nullish(),
  benefits: z.string().nullish(),
  preferredQualifications: z.string().nullish(),
  workSchedule: z.string().nullish(),
  expectedHours: z
    .number("Expected hours is invalid.")
    .int()
    .min(0, "Expected hours cannot be negative.")
    .nullish(),
});

export type JobDescription = z.infer<typeof jobDescriptionSchema>;

export const jobDescriptionDefaultValues: JobDescription = {
  description: "",
  responsibilities: "",
  requirements: "",
  benefits: "",
  preferredQualifications: "",
  workSchedule: "",
  expectedHours: null,
};

export const jobScreeningQuestionSchema = z
  .object({
    jobScreeningQuestionId: z.string().nullish(),
    template: z.enum(JobScreeningQuestionTemplateEnum).nullish(),
    question: stringSchema({ name: "Question" })
      .min(1, "Question is required.")
      .max(
        JOB_SCREENING_QUESTION_MAX_LENGTH,
        `Question must be at most ${JOB_SCREENING_QUESTION_MAX_LENGTH} characters.`,
      ),
    responseType: z.enum(JobScreeningResponseTypeEnum),
    options: z
      .array(
        z
          .string()
          .max(
            JOB_SCREENING_OPTION_MAX_LENGTH,
            `Option must be at most ${JOB_SCREENING_OPTION_MAX_LENGTH} characters.`,
          ),
      )
      .max(
        JOB_SCREENING_MAX_OPTIONS,
        `You can add at most ${JOB_SCREENING_MAX_OPTIONS} options.`,
      )
      .nullish(),
    idealAnswer: z.string().nullish(),
    isRange: z.boolean().nullish(),
    minValue: z.number().min(0, "Minimum value cannot be negative.").nullish(),
    maxValue: z.number().min(0, "Maximum value cannot be negative.").nullish(),
    idealAnswers: z.array(z.string()).nullish(),
    isEssential: z.boolean(),
  })
  .superRefine((val, ctx) => {
    if (
      val.responseType === JobScreeningResponseTypeEnum.NUMERIC &&
      val.isRange
    ) {
      if (typeof val.minValue !== "number") {
        ctx.addIssue({
          code: "custom",
          message: "Minimum value is required.",
          path: ["minValue"],
        });
      }
      if (typeof val.maxValue !== "number") {
        ctx.addIssue({
          code: "custom",
          message: "Maximum value is required.",
          path: ["maxValue"],
        });
      }
      if (
        typeof val.minValue === "number" &&
        typeof val.maxValue === "number" &&
        val.minValue > val.maxValue
      ) {
        ctx.addIssue({
          code: "custom",
          message: "Maximum value must be greater than or equal to minimum.",
          path: ["maxValue"],
        });
      }
    }

    if (!JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(val.responseType)) {
      return;
    }

    const options = val.options ?? [];

    if (options.length < JOB_SCREENING_MIN_OPTIONS) {
      ctx.addIssue({
        code: "custom",
        message: `Add at least ${JOB_SCREENING_MIN_OPTIONS} options.`,
        path: ["options"],
      });
    }

    options.forEach((option, index) => {
      const value = option.trim();

      if (!value) {
        ctx.addIssue({
          code: "custom",
          message: "Option is required.",
          path: ["options", index],
        });
      } else if (
        options.findIndex((other) => other.trim() === value) !== index
      ) {
        ctx.addIssue({
          code: "custom",
          message: "Option must be unique.",
          path: ["options", index],
        });
      }
    });

    if (val.idealAnswers?.some((answer) => !options.includes(answer))) {
      ctx.addIssue({
        code: "custom",
        message: "Ideal answers must be from the available options.",
        path: ["idealAnswers"],
      });
    }
  });

export type JobScreeningQuestion = z.infer<typeof jobScreeningQuestionSchema>;

export const jobScreeningQuestionsSchema = z.object({
  screeningQuestions: z.array(jobScreeningQuestionSchema),
});

export type JobScreeningQuestions = z.infer<typeof jobScreeningQuestionsSchema>;

export const jobScreeningQuestionsDefaultValues: JobScreeningQuestions = {
  screeningQuestions: [],
};

export const jobScreeningQuestionTemplates: Record<
  JobScreeningQuestionTemplateEnum,
  JobScreeningQuestion
> = {
  [JobScreeningQuestionTemplateEnum.WORK_AUTHORIZATION]: {
    question: "Are you legally authorized to work in the United States?",
    responseType: JobScreeningResponseTypeEnum.YES_NO,
    idealAnswer: JobScreeningYesNoAnswerEnum.YES,
    isEssential: true,
  },
  [JobScreeningQuestionTemplateEnum.YEARS_OF_EXPERIENCE]: {
    question: "How many years of relevant experience do you have?",
    responseType: JobScreeningResponseTypeEnum.NUMERIC,
    isRange: false,
    minValue: null,
    isEssential: false,
  },
  [JobScreeningQuestionTemplateEnum.EDUCATION_LEVEL]: {
    question: "What is your highest level of education?",
    responseType: JobScreeningResponseTypeEnum.RADIO,
    options: JOB_SCREENING_EDUCATION_LEVEL_OPTIONS,
    idealAnswers: ["Bachelor's Degree", "Master's Degree", "Doctorate"],
    isEssential: false,
  },
  [JobScreeningQuestionTemplateEnum.BACKGROUND_CHECK]: {
    question: "Are you willing to undergo a background check?",
    responseType: JobScreeningResponseTypeEnum.YES_NO,
    idealAnswer: JobScreeningYesNoAnswerEnum.YES,
    isEssential: true,
  },
  [JobScreeningQuestionTemplateEnum.DRIVERS_LICENSE]: {
    question: "Do you have a valid driver's license?",
    responseType: JobScreeningResponseTypeEnum.YES_NO,
    idealAnswer: JobScreeningYesNoAnswerEnum.YES,
    isEssential: false,
  },
  [JobScreeningQuestionTemplateEnum.LANGUAGE_PROFICIENCY]: {
    question: "What is your proficiency level in English?",
    responseType: JobScreeningResponseTypeEnum.RADIO,
    options: JOB_SCREENING_LANGUAGE_PROFICIENCY_OPTIONS,
    idealAnswers: ["Professional", "Fluent", "Native"],
    isEssential: false,
  },
  [JobScreeningQuestionTemplateEnum.CERTIFICATION]: {
    question: "Which teaching certification do you currently hold?",
    responseType: JobScreeningResponseTypeEnum.RADIO,
    options: JOB_SCREENING_CERTIFICATION_OPTIONS,
    idealAnswers: ["Standard / Professional", "Advanced / Master"],
    isEssential: true,
  },
  [JobScreeningQuestionTemplateEnum.CUSTOM]: {
    question: "",
    responseType: JobScreeningResponseTypeEnum.YES_NO,
    idealAnswer: JobScreeningYesNoAnswerEnum.YES,
    isEssential: false,
  },
};

export const jobScreeningSimulationSchema = z.object({
  answers: z
    .array(z.union([z.string(), z.array(z.string())]))
    .superRefine((answers, ctx) => {
      answers.forEach((answer, index) => {
        const isAnswered = Array.isArray(answer)
          ? answer.length > 0
          : answer.trim().length > 0;

        if (!isAnswered) {
          ctx.addIssue({
            code: "custom",
            message: "Please enter or choose an answer for this question.",
            path: [index],
          });
        }
      });
    }),
});

export type JobScreeningSimulation = z.infer<
  typeof jobScreeningSimulationSchema
>;

export type JobScreeningAnswer = JobScreeningSimulation["answers"][number];

export interface JobScreeningQuestionResult {
  question: JobScreeningQuestion;
  answer: JobScreeningAnswer;
  isMatch: boolean;
}

export interface JobScreeningSimulationResult {
  results: JobScreeningQuestionResult[];
  matchedCount: number;
  totalCount: number;
  score: number;
  isShortlisted: boolean;
}

/** A row of GET /job-profiles, only the fields the wizard reads. */
export const jobProfileApiSchema = z.object({
  jobProfileId: uuidSchema({ name: "Job Profile ID" }),
  name: z.string(),
});

export type ApiJobProfile = z.infer<typeof jobProfileApiSchema>;

export const jobProfileListApiSchema = z.array(jobProfileApiSchema);

/** Response of GET /employer/schools/me, only the fields the wizard reads. */
export const employerSchoolApiSchema = z.object({
  schoolId: uuidSchema({ name: "School ID" }),
  name: z.string(),
  address: z
    .object({
      addressLine1: z.string().nullish(),
      addressLine2: z.string().nullish(),
      city: z.string().nullish(),
      state: z.string().nullish(),
      stateCode: z.string().nullish(),
      zipCode: z.coerce.string().nullish(),
      country: z.string().nullish(),
      countryCode: z.string().nullish(),
    })
    .nullish(),
});

export type ApiEmployerSchool = z.infer<typeof employerSchoolApiSchema>;

/** Response of POST/PUT /employer/jobs, only the fields the wizard reads. */
export const employerJobApiSchema = z.object({
  jobId: uuidSchema({ name: "Job ID" }),
  title: z.string(),
  slug: z.string(),
  status: z.enum(JobStatusEnum).nullish(),
});

export type ApiEmployerJob = z.infer<typeof employerJobApiSchema>;

/** Response of POST/PUT /job-screening-questions, only the id is read. */
export const jobScreeningQuestionApiSchema = z.object({
  jobScreeningQuestionId: uuidSchema({ name: "Screening Question ID" }),
});

export type ApiJobScreeningQuestion = z.infer<
  typeof jobScreeningQuestionApiSchema
>;

/** A row of GET /job-profile-templates, only the fields the wizard reads. */
export const jobProfileTemplateApiSchema = z.object({
  jobProfileTemplateId: uuidSchema({ name: "Job Profile Template ID" }),
  jobProfileId: uuidSchema({ name: "Job Profile ID" }),
  name: z.string(),
  type: z.enum(JobProfileTemplateTypeEnum),
  content: z.string(),
});

export type ApiJobProfileTemplate = z.infer<typeof jobProfileTemplateApiSchema>;

export const jobProfileTemplateListApiSchema = z.array(
  jobProfileTemplateApiSchema,
);

/** A row of GET /job-benefit-templates, only the fields the wizard reads. */
export const jobBenefitTemplateApiSchema = z.object({
  jobBenefitTemplateId: uuidSchema({ name: "Job Benefit Template ID" }),
  name: z.string(),
  content: z.string(),
});

export type ApiJobBenefitTemplate = z.infer<typeof jobBenefitTemplateApiSchema>;

export const jobBenefitTemplateListApiSchema = z.array(
  jobBenefitTemplateApiSchema,
);
