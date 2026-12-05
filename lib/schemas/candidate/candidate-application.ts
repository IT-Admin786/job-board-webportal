import { z } from "zod";

import {
  dateStringSchema,
  numberSchema,
  stringSchema,
  uuidSchema,
} from "@/lib/schemas/common";
import { JobApplicationStatusEnum, JobLocationTypeEnum } from "@/lib/types";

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
