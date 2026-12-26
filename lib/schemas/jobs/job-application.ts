import { type DefaultValues } from "react-hook-form";
import { z } from "zod";

import { LINKEDIN_URL_REGEX } from "@/lib/constants";
import {
  addressSchema,
  dateStringSchema,
  documentSchema,
  emailSchema,
  genderSchema,
  mobileSchema,
  nameSchema,
  numberSchema,
  stringSchema,
  urlSchema,
  uuidSchema,
} from "@/lib/schemas/";
import { JobApplicationStatusEnum } from "@/lib/types/job";
import {
  EducationLevel,
  ResumeParseStatusEnum,
} from "@/lib/types/job-application";
import { resumeContactSchema } from "./contact";
import { jobApplicationScreeningAnswerSchema } from "./job-screening-question";

export const jobApplicationEducationSchema = z
  .object({
    educationLevel: z.enum(EducationLevel),
    nameOfSchool: stringSchema({ name: "School Name" }).min(
      1,
      "School Name is required",
    ),
    degree: stringSchema({ name: "Degree" }).min(1, "Degree is required"),
    gpa: stringSchema({ name: "GPA" }).nullish(),
    graduationDate: dateStringSchema({ name: "Graduation Date" }).nullish(),
    address: stringSchema({ name: "Address" }).nullish(),
    isCurrentlyPersuing: z.boolean().nullish(),
  })
  .superRefine((data, ctx) => {
    if (data.isCurrentlyPersuing !== true && data.graduationDate == null) {
      ctx.addIssue({
        code: "custom",
        message: "Graduation Date is required",
        path: ["graduationDate"],
      });
    }
  });

export const defaultJobApplicationEducation: JobApplicationEducationInput = {
  educationLevel: EducationLevel.UNDERGRADUATE,
  nameOfSchool: "",
  degree: "",
  gpa: "",
  address: "",
  isCurrentlyPersuing: false,
};

export const jobApplicationEmploymentSchema = z
  .object({
    schoolName: stringSchema({ name: "School Name" }).min(
      1,
      "School Name is required",
    ),
    title: stringSchema({ name: "Title" }).min(1, "Title is required"),
    // employerMobile: mobileSchema({name: 'Employer Mobile'}),
    // supervisorMobile: mobileSchema({name: 'Supervisor Mobile'}),
    // employerEmail: emailSchema,
    // supervisorEmail: emailSchema,
    fromDate: dateStringSchema({ name: "From Date" }),
    description: stringSchema({ name: "Description" }).nullish(),
    toDate: dateStringSchema({ name: "To Date" }).nullish(),
    currentlyWorking: z.boolean().nullish(),
  })
  .superRefine((data, ctx) => {
    if (
      data.currentlyWorking !== undefined &&
      data.currentlyWorking !== true &&
      data.toDate == null
    ) {
      ctx.addIssue({
        code: "custom",
        message: "To Date is required",
        path: ["toDate"],
      });
    }
  });

export const defaultJobApplicationEmployment: JobApplicationEmploymentInput = {
  schoolName: "",
  title: "",
  description: "",
  fromDate: "",
  currentlyWorking: false,
};

export const jobApplicationCertificationSchema = z
  .object({
    certificationArea: stringSchema({ name: "Certification Area" }).min(
      1,
      "Certification Area is required",
    ),
    certificateId: stringSchema({ name: "Certificate ID" }).nullish(),
    issueDate: dateStringSchema({ name: "Issue Date" }).nullish(),
    expirationDate: dateStringSchema({ name: "Expiration Date" }).nullish(),
    address: stringSchema({ name: "Address" }).nullish(),
    doesNotExpire: z.boolean().nullish(),
  })
  .superRefine((data, ctx) => {
    if (data.doesNotExpire !== true && data.expirationDate == null) {
      ctx.addIssue({
        code: "custom",
        message: "Expiration Date is required",
        path: ["expirationDate"],
      });
    }
  });

export const defaultJobApplicationCertification: JobApplicationCertificationInput =
  {
    certificationArea: "",
    certificateId: "",
    address: "",
  };

/** A document already on the candidate's profile, sent by reference instead of uploaded. */
export const savedDocumentSchema = z.object({
  isSaved: z.literal(true),
  name: stringSchema({ name: "File name" }),
  contactDocumentId: uuidSchema({ name: "Document ID" }).optional(),
});

/** Keeps the zip code as text, as a number would drop its leading zeros. */
const jobApplicationAddressSchema = addressSchema.extend({
  zipCode: stringSchema({ name: "Zip code" }),
});

export const jobApplicationSchema = z.object({
  firstName: nameSchema({ name: "First name" }),
  lastName: nameSchema({ name: "Last name" }),
  email: emailSchema,
  primaryMobile: mobileSchema({ name: "Primary mobile" }).min(
    1,
    "Primary mobile is required",
  ),
  linkedinUrl: urlSchema({ name: "Linkedin URL" })
    .refine(
      (url) => LINKEDIN_URL_REGEX.test(url),
      "Linkedin URL must be a linkedin.com link",
    )
    .nullish(),
  gender: genderSchema({ name: "Gender" }).nullish(),
  address: jobApplicationAddressSchema.nullish(),
  resume: z.union(
    [documentSchema({ name: "Resume" }), savedDocumentSchema],
    "Resume is required.",
  ),
  coverLetter: z
    .union([documentSchema({ name: "Cover letter" }), savedDocumentSchema])
    .nullish(),
  educations: z.array(jobApplicationEducationSchema).max(10).nullish(),
  employmentHistories: z
    .array(jobApplicationEmploymentSchema)
    .max(10)
    .nullish(),
  certifications: z.array(jobApplicationCertificationSchema).max(10).nullish(),
});

export const jobApplicationScreeningAnswersSchema = z.object({
  screeningAnswers: z.array(jobApplicationScreeningAnswerSchema),
});

export type JobApplicationEducation = z.infer<
  typeof jobApplicationEducationSchema
>;
export type JobApplicationEducationInput = z.input<
  typeof jobApplicationEducationSchema
>;

export type JobApplicationEmployment = z.infer<
  typeof jobApplicationEmploymentSchema
>;
export type JobApplicationEmploymentInput = z.input<
  typeof jobApplicationEmploymentSchema
>;

export type JobApplicationCertification = z.infer<
  typeof jobApplicationCertificationSchema
>;
export type JobApplicationCertificationInput = z.input<
  typeof jobApplicationCertificationSchema
>;

export type JobApplicationAddress = z.infer<typeof jobApplicationAddressSchema>;
export type JobApplicationInput = z.input<typeof jobApplicationSchema>;
export type JobApplication = z.infer<typeof jobApplicationSchema>;

export type JobApplicationScreeningAnswersInput = z.input<
  typeof jobApplicationScreeningAnswersSchema
>;
export type JobApplicationScreeningAnswers = z.infer<
  typeof jobApplicationScreeningAnswersSchema
>;

export const jobApplicationDefaultValues: DefaultValues<JobApplicationInput> = {
  firstName: "",
  lastName: "",
  email: "",
  primaryMobile: "",
  linkedinUrl: null,
  gender: null,
  resume: undefined,
  address: null,
  coverLetter: null,
};

const resumeSchema = z.object({
  attachmentId: uuidSchema({ name: "Job Attachment ID" }).nullish(),
  filename: stringSchema({ name: "Filename" }).nullish(),
  mimeType: stringSchema({ name: "Mime Type" }).nullish(),
  size: numberSchema({ name: "Size" }).nullish(),
  status: z.enum(ResumeParseStatusEnum).nullish(),
  parsedAt: dateStringSchema({ name: "Parsed At" }).nullish(),
});

export const uploadResumeDataSchema = z.object({
  applicationId: uuidSchema({ name: "Job Application ID" }).nullish(),
  contactId: uuidSchema({ name: "Contact ID" }).nullish(),
  resume: resumeSchema.nullish(),
  candidate: resumeContactSchema.nullish(),
  /** Only for guests: required to update the application, valid for 20 minutes. */
  token: stringSchema({ name: "Token" }).nullish(),
});

export type UploadResumeData = z.infer<typeof uploadResumeDataSchema>;

/** Response data of the guest POST /job-applications. */
export const guestSavedJobApplicationSchema = z.object({
  application: z.object({
    jobApplicationId: uuidSchema({ name: "Job Application ID" }),
    appliedAt: dateStringSchema({ name: "Applied At" }).nullish(),
    status: z.enum(JobApplicationStatusEnum).nullish(),
  }),
  token: stringSchema({ name: "Token" }),
});
