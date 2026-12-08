import { z } from "zod";

import {
  dateStringSchema,
  numberSchema,
  stringSchema,
  uuidSchema,
} from "@/lib/schemas/common";
import { jobApiSchema } from "@/lib/schemas/jobs/job";
import {
  JobApplicationActivityTypeEnum,
  JobApplicationStatusEnum,
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
} from "@/lib/types";

export const candidateApplicationStatusSchema = z.enum([
  JobApplicationStatusEnum.APPLIED,
  JobApplicationStatusEnum.SHORTLISTED,
  JobApplicationStatusEnum.HIRED,
  JobApplicationStatusEnum.REJECTED,
]);

/** A row of GET /candidate/job-applications. */
export const candidateApplicationApiSchema = z.object({
  jobApplicationId: uuidSchema({ name: "Job Application ID" }),
  jobId: uuidSchema({ name: "Job ID" }),
  status: candidateApplicationStatusSchema,
  appliedAt: dateStringSchema({ name: "Applied At" }).nullish(),
  updatedAt: dateStringSchema({ name: "Updated At" }),
  job: z.object({
    jobId: uuidSchema({ name: "Job ID" }),
    title: stringSchema({ name: "Job Title" }),
    slug: stringSchema({ name: "Job Slug" }),
    locationType: z.enum(JobLocationTypeEnum).nullish(),
    school: z
      .object({
        schoolId: uuidSchema({ name: "School ID" }),
        name: stringSchema({ name: "School Name" }),
        logoUrl: stringSchema({ name: "School Logo" }).nullish(),
      })
      .nullish(),
    address: z
      .object({
        city: stringSchema({ name: "City" }).nullish(),
        state: stringSchema({ name: "State" }).nullish(),
        stateCode: stringSchema({ name: "State Code" }).nullish(),
      })
      .nullish(),
  }),
});

export type ApiCandidateApplication = z.infer<
  typeof candidateApplicationApiSchema
>;

export const candidateApplicationListApiSchema = z.array(
  candidateApplicationApiSchema,
);

/** Response shape for GET /candidate/job-applications/status-counts. */
export const candidateApplicationStatusCountsApiSchema = z.object({
  all: numberSchema({ name: "All" }),
  [JobApplicationStatusEnum.APPLIED]: numberSchema({ name: "Submitted" }),
  [JobApplicationStatusEnum.SHORTLISTED]: numberSchema({ name: "In Review" }),
  [JobApplicationStatusEnum.HIRED]: numberSchema({ name: "Offer" }),
  [JobApplicationStatusEnum.REJECTED]: numberSchema({ name: "Closed" }),
});

export type ApiCandidateApplicationStatusCounts = z.infer<
  typeof candidateApplicationStatusCountsApiSchema
>;

const candidateApplicationAttachmentApiSchema = z.object({
  jobAttachmentId: uuidSchema({ name: "Attachment ID" }),
  name: stringSchema({ name: "File Name" }),
  attachmentUrl: stringSchema({ name: "File URL" }),
  mimeType: stringSchema({ name: "File Type" }).nullish(),
  size: numberSchema({ name: "File Size" }).nullish(),
  createdAt: dateStringSchema({ name: "Uploaded At" }),
});

export type ApiCandidateApplicationAttachment = z.infer<
  typeof candidateApplicationAttachmentApiSchema
>;

const candidateApplicationScreeningQuestionApiSchema = z.object({
  jobScreeningQuestionId: uuidSchema({ name: "Screening Question ID" }),
  question: stringSchema({ name: "Question" }),
  applicationAnswers: z.array(
    z.object({
      jobApplicationQuestionAnswerId: uuidSchema({ name: "Answer ID" }),
      answerLabel: stringSchema({ name: "Answer Label" }),
      answerValue: stringSchema({ name: "Answer Value" }),
    }),
  ),
});

export type ApiCandidateApplicationScreeningQuestion = z.infer<
  typeof candidateApplicationScreeningQuestionApiSchema
>;

const candidateApplicationTimelineStepApiSchema = z.object({
  jobApplicationActivityId: uuidSchema({ name: "Activity ID" }),
  activityType: z.enum(JobApplicationActivityTypeEnum),
  status: z.enum(JobApplicationStatusEnum).nullish(),
  createdAt: dateStringSchema({ name: "Activity Time" }),
});

export type ApiCandidateApplicationTimelineStep = z.infer<
  typeof candidateApplicationTimelineStepApiSchema
>;

/** Response shape for GET /candidate/job-applications/:jobApplicationId. */
export const candidateApplicationDetailsApiSchema = z.object({
  jobApplicationId: uuidSchema({ name: "Job Application ID" }),
  firstName: stringSchema({ name: "First Name" }).nullish(),
  middleName: stringSchema({ name: "Middle Name" }).nullish(),
  lastName: stringSchema({ name: "Last Name" }).nullish(),
  email: stringSchema({ name: "Email" }).nullish(),
  primaryMobile: stringSchema({ name: "Mobile" }).nullish(),
  city: stringSchema({ name: "City" }).nullish(),
  state: stringSchema({ name: "State" }).nullish(),
  status: candidateApplicationStatusSchema,
  appliedAt: dateStringSchema({ name: "Applied At" }).nullish(),
  updatedAt: dateStringSchema({ name: "Updated At" }),
  resume: candidateApplicationAttachmentApiSchema.nullish(),
  coverLetter: candidateApplicationAttachmentApiSchema.nullish(),
  job: candidateApplicationApiSchema.shape.job.extend({
    contractType: z.enum(JobContractTypeEnum).nullish(),
    minPay: numberSchema({ name: "Minimum Pay" }).nullish(),
    maxPay: numberSchema({ name: "Maximum Pay" }).nullish(),
    showPayBy: z.enum(JobPayCycleEnum).nullish(),
    doNotDisclosePay: z.boolean().nullish(),
  }),
  screeningQuestions: z.array(candidateApplicationScreeningQuestionApiSchema),
  timeline: z.array(candidateApplicationTimelineStepApiSchema),
});

export type ApiCandidateApplicationDetails = z.infer<
  typeof candidateApplicationDetailsApiSchema
>;

/** A row of GET /candidate/job-applications/:jobApplicationId/similar-jobs. */
export const candidateSimilarJobApiSchema = jobApiSchema.extend({
  school: z.object({ name: stringSchema({ name: "School Name" }) }).nullish(),
});

export type ApiCandidateSimilarJob = z.infer<
  typeof candidateSimilarJobApiSchema
>;

export const candidateSimilarJobListApiSchema = z.array(
  candidateSimilarJobApiSchema,
);
