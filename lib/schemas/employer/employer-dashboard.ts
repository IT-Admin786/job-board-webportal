import { z } from "zod";

import { JobApplicationStatusEnum, JobStatusEnum } from "@/lib/types/job";

/** Response shape for GET /employer/jobs/dashboard-summary. */
export const employerDashboardSummaryApiSchema = z.object({
  activeJobs: z.number(),
  totalApplicants: z.number(),
  expiringSoon: z.number(),
});

export type ApiEmployerDashboardSummary = z.infer<
  typeof employerDashboardSummaryApiSchema
>;

/** A row of GET /employer/jobs/performance. Dates come as "yyyy-MM-dd". */
export const jobPerformanceApiSchema = z.object({
  jobId: z.string(),
  title: z.string(),
  status: z.enum(JobStatusEnum).nullish(),
  totalApplicants: z.number(),
  postedOn: z.string().nullish(),
  expiresAt: z.string().nullish(),
});

export type ApiJobPerformance = z.infer<typeof jobPerformanceApiSchema>;

export const jobPerformanceListApiSchema = z.array(jobPerformanceApiSchema);

/** A row of GET /employer/jobs/applicants/recent. appliedAt is an ISO timestamp. */
export const recentApplicantApiSchema = z.object({
  jobApplicationId: z.string(),
  firstName: z.string().nullish(),
  middleName: z.string().nullish(),
  lastName: z.string().nullish(),
  status: z.enum(JobApplicationStatusEnum).nullish(),
  appliedAt: z.string().nullish(),
  job: z.object({
    jobId: z.string(),
    title: z.string(),
  }),
});

export type ApiRecentApplicant = z.infer<typeof recentApplicantApiSchema>;

export const recentApplicantListApiSchema = z.array(recentApplicantApiSchema);
