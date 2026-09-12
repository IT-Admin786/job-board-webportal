import { z } from "zod";

import { jobCardJobSchema } from "./job-card";

export const jobDetailCategorySchema = z.object({
  name: z.string(),
});

export type JobDetailCategory = z.infer<typeof jobDetailCategorySchema>;

export const jobDetailAddressSchema = z.object({
  city: z.string(),
  stateCode: z.string(),
});

export type JobDetailAddress = z.infer<typeof jobDetailAddressSchema>;

export const jobDetailSchoolSchema = z.object({
  name: z.string(),
  logoUrl: z.string().nullish(),
  website: z.string().nullish(),
});

export type JobDetailSchool = z.infer<typeof jobDetailSchoolSchema>;

/** Minimal shape JobDetailView needs, kept independent of the API schema. */
export const jobDetailViewJobSchema = jobCardJobSchema.omit({ jobId: true }).extend({
  description: z.string().nullish(),
  responsibilities: z.string().nullish(),
  requirements: z.string().nullish(),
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
