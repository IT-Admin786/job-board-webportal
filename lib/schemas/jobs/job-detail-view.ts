import { z } from "zod";

import { JobPayCycleEnum } from "@/lib/types";
import { jobCardJobSchema } from "./job-card";

export const jobDetailCategorySchema = z.object({
  jobCategoryId: z.string(),
  name: z.string(),
});

export type JobDetailCategory = z.infer<typeof jobDetailCategorySchema>;

export const jobDetailAddressSchema = z.object({
  city: z.string(),
  stateCode: z.string().nullish(),
});

export type JobDetailAddress = z.infer<typeof jobDetailAddressSchema>;

export const jobDetailSchoolSchema = z.object({
  name: z.string(),
  description: z.string().nullish(),
  logoUrl: z.string().nullish(),
  website: z.string().nullish(),
});

export type JobDetailSchool = z.infer<typeof jobDetailSchoolSchema>;

/** Minimal shape JobDetailView needs, kept independent of the API schema. */
export const jobDetailViewJobSchema = jobCardJobSchema
  .omit({ jobId: true })
  .extend({
    urgentlyNeeded: z.boolean().nullish(),
    expiresAt: z.string().nullish(),
    paymentCycle: z.enum(JobPayCycleEnum).nullish(),
    description: z.string().nullish(),
    responsibilities: z.string().nullish(),
    requirements: z.string().nullish(),
    preferredQualifications: z.string().nullish(),
    workSchedule: z.string().nullish(),
    benefits: z.string().nullish(),
    applyFromUrl: z.string().nullish(),
    category: jobDetailCategorySchema.nullish(),
    address: jobDetailAddressSchema.nullish(),
    school: jobDetailSchoolSchema.nullish(),
    similarJobs: z.array(jobCardJobSchema),
    applicantsCount: z.number(),
  });

export type JobDetailViewJob = z.infer<typeof jobDetailViewJobSchema>;
