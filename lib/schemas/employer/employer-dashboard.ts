import { z } from "zod";

import {
  addressApiSchema,
  dateStringSchema,
  jobApiSchema,
  jobCategoryApiSchema,
  jobSchoolVerificationApiSchema,
  nameSchema,
  numberSchema,
  schoolApiSchema,
  stringSchema,
  uuidSchema,
} from "@/lib/schemas";
import { JobApplicationStatusEnum, JobStatusEnum } from "@/lib/types";
import { jobProfileApiSchema } from "./post-job";
import { screeningQuestionApiSchema } from "./screening-question";

export const jobApplicationStatusSchema = z.enum(JobApplicationStatusEnum);

export const jobStatusSchema = z.enum(JobStatusEnum);

/** Response shape for GET /employer/jobs/dashboard-summary. */
export const employerDashboardSummaryApiSchema = z.object({
  activeJobs: numberSchema({ name: "Active Jobs" }),
  totalApplicants: numberSchema({ name: "Total Applicants" }),
  expiringSoon: numberSchema({ name: "Expiring Soon" }),
});

export type ApiEmployerDashboardSummary = z.infer<
  typeof employerDashboardSummaryApiSchema
>;

/** A row of GET /employer/jobs/performance. Dates come as "yyyy-MM-dd". */
export const jobPerformanceApiSchema = z.object({
  jobId: uuidSchema({ name: "Job ID" }),
  title: stringSchema({ name: "Job Title" }),
  slug: stringSchema({ name: "Job Slug" }),
  status: jobStatusSchema.nullish(),
  totalApplicants: numberSchema({ name: "Total Applicants" }),
  postedOn: stringSchema({ name: "Posted On" }).nullish(),
  expiresAt: stringSchema({ name: "Expires At" }).nullish(),
  school: jobSchoolVerificationApiSchema.nullish(),
});

export type ApiJobPerformance = z.infer<typeof jobPerformanceApiSchema>;

export const jobPerformanceListApiSchema = z.array(jobPerformanceApiSchema);

/** Response shape for GET /employer/jobs/:jobId/details. */
export const employerJobDetailApiSchema = jobApiSchema.extend({
  status: jobStatusSchema.nullish(),
  category: jobCategoryApiSchema.nullish(),
  profile: jobProfileApiSchema.nullish(),
  address: addressApiSchema.nullish(),
  school: schoolApiSchema.nullish(),
  screeningQuestions: z.array(screeningQuestionApiSchema).nullish(),
});

export type ApiEmployerJobDetail = z.infer<typeof employerJobDetailApiSchema>;

/** An application in GET /employer/jobs/:jobId/details, without its job. */
export const jobRecentApplicationApiSchema = z.object({
  jobApplicationId: uuidSchema({ name: "Job Application ID" }),
  firstName: nameSchema({ name: "First Name" }).nullish(),
  middleName: stringSchema({ name: "Middle Name" }).nullish(),
  lastName: nameSchema({ name: "Last Name" }).nullish(),
  status: jobApplicationStatusSchema.nullish(),
  appliedAt: dateStringSchema({ name: "Applied At" }).nullish(),
});

export type ApiJobRecentApplication = z.infer<
  typeof jobRecentApplicationApiSchema
>;

/** Response shape for GET /employer/jobs/:jobId/details. */
export const employerJobDetailResponseApiSchema = z.object({
  job: employerJobDetailApiSchema,
  recentApplications: z.array(jobRecentApplicationApiSchema).nullish(),
});

export type ApiEmployerJobDetailResponse = z.infer<
  typeof employerJobDetailResponseApiSchema
>;

/** A row of GET /employer/jobs/applicants/recent. */
export const recentApplicantApiSchema = jobRecentApplicationApiSchema.extend({
  job: z.object({
    jobId: uuidSchema({ name: "Job ID" }),
    title: stringSchema({ name: "Job Title" }),
  }),
});

export type ApiRecentApplicant = z.infer<typeof recentApplicantApiSchema>;

export const recentApplicantListApiSchema = z.array(recentApplicantApiSchema);
