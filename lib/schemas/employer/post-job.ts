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
import { jobSchoolVerificationApiSchema } from "@/lib/schemas/jobs/school";
import {
  JobBenefitEnum,
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
  JobScreeningQuestionTemplateEnum,
  JobScreeningResponseTypeEnum,
  JobScreeningYesNoAnswerEnum,
  JobShowPayByEnum,
  JobStatusEnum,
  ScreeningQuestionInputTypeEnum,
} from "@/lib/types";
import { parsePayAmount, stripHtml } from "@/lib/utils";

const requiredAddressFields = [
  ["city", "city"],
  ["state", "state"],
  ["zipCode", "ZIP code"],
  ["country", "country"],
] as const;

/** A custom job location, used when the school's address isn't chosen. */
export const jobAddressSchema = z.object({
  addressLine1: stringSchema({ name: "Address line 1" }),
  addressLine2: stringSchema({ name: "Address line 2" }),
  city: stringSchema({ name: "City" }),
  state: stringSchema({ name: "State" }),
  stateCode: stringSchema({ name: "State code" }).nullish(),
  zipCode: stringSchema({ name: "Zip code" }),
  country: stringSchema({ name: "Country" }),
  countryCode: stringSchema({ name: "Country code" }).nullish(),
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
    jobProfileId: stringSchema({ name: "Job profile" }).min(
      1,
      "Job profile is required.",
    ),
    noOfPositions: z
      .number("Number of openings is invalid.")
      .int()
      .min(1, "There must be at least one opening."),
    locationType: z.enum(JobLocationTypeEnum, "Work model is required."),
    expiresAt: stringSchema({ name: "Application deadline" }).min(
      1,
      "Application deadline is required.",
    ),
    urgentlyNeeded: z.boolean(),
    isSchoolAddress: z.boolean(),
    /** The employer's school, or the one an employer without a school picked. */
    schoolId: stringSchema({ name: "School" }).nullish(),
    address: jobAddressSchema,
  })
  .superRefine((val, ctx) => {
    if (val.isSchoolAddress) {
      if (!val.schoolId) {
        ctx.addIssue({
          code: "custom",
          message: "Choose the school the job is at.",
          path: ["schoolId"],
        });
      }

      return;
    }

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
  jobProfileId: "",
  noOfPositions: 1,
  locationType: JobLocationTypeEnum.ON_SITE,
  expiresAt: "",
  urgentlyNeeded: false,
  isSchoolAddress: false,
  schoolId: null,
  address: jobAddressDefaultValues,
};

const payAmountSchema = z
  .string()
  .nullish()
  .transform(parsePayAmount)
  .pipe(
    z.number("Pay is invalid.").min(0, "Pay cannot be negative.").nullable(),
  );

export const jobCompensationSchema = z
  .object({
    contractType: z.enum(JobContractTypeEnum).nullish(),
    paymentCycle: z.enum(JobPayCycleEnum).nullish(),
    showPayBy: z.enum(JobShowPayByEnum).nullish(),
    minPay: payAmountSchema,
    maxPay: payAmountSchema,
    doNotDisclosePay: z.boolean(),
    expectedHours: z
      .number("Expected hours is invalid.")
      .int()
      .min(0, "Expected hours cannot be negative.")
      .max(48, "Expected hours cannot exceed 48 hours per week.")
      .nullish(),
    /** Benefits drafted into the description; never sent to the API. */
    benefits: z.array(z.enum(JobBenefitEnum)),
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

export type JobCompensation = z.output<typeof jobCompensationSchema>;

export type JobCompensationInput = z.input<typeof jobCompensationSchema>;

export const jobCompensationDefaultValues: JobCompensationInput = {
  contractType: JobContractTypeEnum.FULL_TIME,
  paymentCycle: JobPayCycleEnum.MONTHLY,
  showPayBy: JobShowPayByEnum.ANNUALLY,
  minPay: null,
  maxPay: null,
  doNotDisclosePay: false,
  expectedHours: null,
  benefits: [],
};

export const jobDescriptionSchema = z.object({
  description: stringSchema({ name: "Description" }).refine(
    (html) => stripHtml(html).length > 0,
    "Description is required.",
  ),
});

export type JobDescription = z.infer<typeof jobDescriptionSchema>;

export const jobDescriptionDefaultValues: JobDescription = {
  description: "",
};

export const jobScreeningQuestionSchema = z
  .object({
    jobScreeningQuestionId: stringSchema({
      name: "Screening question ID",
    }).nullish(),
    template: z.enum(JobScreeningQuestionTemplateEnum).nullish(),
    /** The suggested question this one was added from. */
    screeningQuestionId: stringSchema({
      name: "Screening question ID",
    }).nullish(),
    question: stringSchema({ name: "Question" })
      .min(1, "Question is required.")
      .max(
        JOB_SCREENING_QUESTION_MAX_LENGTH,
        `Question must be at most ${JOB_SCREENING_QUESTION_MAX_LENGTH} characters.`,
      ),
    responseType: z.enum(JobScreeningResponseTypeEnum),
    options: z
      .array(
        stringSchema({ name: "Option" }).max(
          JOB_SCREENING_OPTION_MAX_LENGTH,
          `Option must be at most ${JOB_SCREENING_OPTION_MAX_LENGTH} characters.`,
        ),
      )
      .max(
        JOB_SCREENING_MAX_OPTIONS,
        `You can add at most ${JOB_SCREENING_MAX_OPTIONS} options.`,
      )
      .nullish(),
    idealAnswer: stringSchema({ name: "Ideal answer" }).nullish(),
    isRange: z.boolean().nullish(),
    minValue: z
      .number()
      .int("Minimum value must be a whole number.")
      .min(0, "Minimum value cannot be negative.")
      .nullish(),
    maxValue: z
      .number()
      .int("Maximum value must be a whole number.")
      .min(0, "Maximum value cannot be negative.")
      .nullish(),
    idealAnswers: z.array(stringSchema({ name: "Ideal answer" })).nullish(),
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
    isEssential: false,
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
    isEssential: false,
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
    isEssential: false,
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
    .array(
      z.union([
        stringSchema({ name: "Answer" }),
        z.array(stringSchema({ name: "Answer" })),
      ]),
    )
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
  name: stringSchema({ name: "Name" }),
  category: z
    .object({
      jobCategoryId: uuidSchema({ name: "Job Category ID" }),
      name: stringSchema({ name: "Name" }),
    })
    .nullish(),
});

export type ApiJobProfile = z.infer<typeof jobProfileApiSchema>;

export const jobProfileListApiSchema = z.array(jobProfileApiSchema);

/** Response of GET /employer/schools/me, only the fields the wizard reads. */
export const employerSchoolApiSchema = z.object({
  schoolId: uuidSchema({ name: "School ID" }),
  name: stringSchema({ name: "Name" }),
  address: z
    .object({
      addressLine1: stringSchema({ name: "Address line 1" }).nullish(),
      addressLine2: stringSchema({ name: "Address line 2" }).nullish(),
      city: stringSchema({ name: "City" }).nullish(),
      state: stringSchema({ name: "State" }).nullish(),
      stateCode: stringSchema({ name: "State code" }).nullish(),
      zipCode: z.coerce.string().nullish(),
      country: stringSchema({ name: "Country" }).nullish(),
      countryCode: stringSchema({ name: "Country code" }).nullish(),
    })
    .nullish(),
});

export type ApiEmployerSchool = z.infer<typeof employerSchoolApiSchema>;

export const employerSchoolListApiSchema = z.array(employerSchoolApiSchema);

/** A row of GET /employer/districts, only the fields the wizard reads. */
export const employerDistrictApiSchema = z.object({
  districtId: uuidSchema({ name: "District ID" }),
  name: stringSchema({ name: "Name" }),
});

export type ApiEmployerDistrict = z.infer<typeof employerDistrictApiSchema>;

export const employerDistrictListApiSchema = z.array(employerDistrictApiSchema);

/** A school an employer adds when the one the job is at isn't listed. */
export const newSchoolSchema = z
  .object({
    name: stringSchema({ name: "School name" }).min(
      1,
      "School name is required.",
    ),
    districtId: stringSchema({ name: "District" }).min(
      1,
      "District is required.",
    ),
    address: jobAddressSchema,
  })
  .superRefine((val, ctx) => {
    const missingFields = requiredAddressFields.filter(
      ([field]) => !val.address[field].trim(),
    );

    if (missingFields.length === requiredAddressFields.length) {
      ctx.addIssue({
        code: "custom",
        message: "School address is required.",
        path: ["address"],
      });
    } else if (missingFields.length) {
      ctx.addIssue({
        code: "custom",
        message: `This address has no ${missingFields
          .map(([, label]) => label)
          .join(", ")}. Pick a more specific one.`,
        path: ["address"],
      });
    }
  });

export type NewSchool = z.infer<typeof newSchoolSchema>;

export const newSchoolDefaultValues: NewSchool = {
  name: "",
  districtId: "",
  address: jobAddressDefaultValues,
};

/** Response of POST/PUT /employer/jobs, only the fields the wizard reads. */
export const employerJobApiSchema = z.object({
  jobId: uuidSchema({ name: "Job ID" }),
  title: stringSchema({ name: "Title" }),
  slug: stringSchema({ name: "Slug" }),
  status: z.enum(JobStatusEnum).nullish(),
  school: jobSchoolVerificationApiSchema.nullish(),
});

export type ApiEmployerJob = z.infer<typeof employerJobApiSchema>;

/** Response of POST/PUT /job-screening-questions, only the id is read. */
export const jobScreeningQuestionApiSchema = z.object({
  jobScreeningQuestionId: uuidSchema({ name: "Screening Question ID" }),
});

export type ApiJobScreeningQuestion = z.infer<
  typeof jobScreeningQuestionApiSchema
>;

export const jobScreeningQuestionListApiSchema = z.array(
  jobScreeningQuestionApiSchema,
);

/** A row of GET /job-profile-templates, only the fields the wizard reads. */
export const jobProfileTemplateApiSchema = z.object({
  jobProfileTemplateId: uuidSchema({ name: "Job Profile Template ID" }),
  jobProfileId: uuidSchema({ name: "Job Profile ID" }),
  name: stringSchema({ name: "Name" }),
  description: stringSchema({ name: "Description" }),
  content: stringSchema({ name: "Content" }),
});

export type ApiJobProfileTemplate = z.infer<typeof jobProfileTemplateApiSchema>;

export const jobProfileTemplateListApiSchema = z.array(
  jobProfileTemplateApiSchema,
);

/** A row of GET /screening-question-categories. */
export const screeningQuestionCategoryApiSchema = z.object({
  screeningQuestionCategoryId: uuidSchema({
    name: "Screening Question Category ID",
  }),
  name: stringSchema({ name: "Name" }),
});

export type ApiScreeningQuestionCategory = z.infer<
  typeof screeningQuestionCategoryApiSchema
>;

export const screeningQuestionCategoryListApiSchema = z.array(
  screeningQuestionCategoryApiSchema,
);

/** A row of GET /screening-questions, a question an employer can add. */
export const suggestedScreeningQuestionApiSchema = z.object({
  screeningQuestionId: uuidSchema({ name: "Screening Question ID" }),
  screeningQuestionCategoryId: uuidSchema({
    name: "Screening Question Category ID",
  }).nullish(),
  question: stringSchema({ name: "Question" }),
  inputType: z.enum(ScreeningQuestionInputTypeEnum),
  options: z
    .array(
      z.object({
        value: stringSchema({ name: "Option Value" }),
        label: stringSchema({ name: "Option Label" }),
      }),
    )
    .nullish(),
});

export type ApiSuggestedScreeningQuestion = z.infer<
  typeof suggestedScreeningQuestionApiSchema
>;

export const suggestedScreeningQuestionListApiSchema = z.array(
  suggestedScreeningQuestionApiSchema,
);

/** A row of GET /job-profile-screening-questions. */
export const jobProfileScreeningQuestionApiSchema = z.object({
  jobProfileScreeningQuestionId: uuidSchema({
    name: "Job Profile Screening Question ID",
  }),
  dealBreaker: z.boolean(),
  screeningQuestion: suggestedScreeningQuestionApiSchema,
  idealAnswers: z
    .array(z.object({ idealAnswer: stringSchema({ name: "Ideal Answer" }) }))
    .nullish(),
});

export type ApiJobProfileScreeningQuestion = z.infer<
  typeof jobProfileScreeningQuestionApiSchema
>;

export const jobProfileScreeningQuestionListApiSchema = z.array(
  jobProfileScreeningQuestionApiSchema,
);

/** A row of GET /job-benefit-templates, only the fields the wizard reads. */
export const jobBenefitTemplateApiSchema = z.object({
  jobBenefitTemplateId: uuidSchema({ name: "Job Benefit Template ID" }),
  name: stringSchema({ name: "Name" }),
  description: stringSchema({ name: "Description" }),
  content: stringSchema({ name: "Content" }),
});

export type ApiJobBenefitTemplate = z.infer<typeof jobBenefitTemplateApiSchema>;

export const jobBenefitTemplateListApiSchema = z.array(
  jobBenefitTemplateApiSchema,
);
