import { z } from "zod";

import { numberSchema, stringSchema, uuidSchema } from "@/lib/schemas/common";
import { schoolApiSchema } from "@/lib/schemas/schools/school";
import { jobCardJobSchema } from "./job-card";

export const jobDetailCategorySchema = z.object({
  jobCategoryId: uuidSchema(),
  name: stringSchema(),
});

export type JobDetailCategory = z.infer<typeof jobDetailCategorySchema>;

export const jobDetailAddressSchema = z.object({
  addressLine1: stringSchema().nullish(),
  city: stringSchema(),
  stateCode: stringSchema().nullish(),
  state: stringSchema().nullish(),
  zipCode: numberSchema().nullish(),
  location: z
    .object({
      coordinates: z.array(z.number()).length(2).nullish(),
    })
    .nullish(),
});

export type JobDetailAddress = z.infer<typeof jobDetailAddressSchema>;

export const jobDetailSchoolSchema = schoolApiSchema.pick({
  name: true,
  description: true,
  logoUrl: true,
  website: true,
});

export type JobDetailSchool = z.infer<typeof jobDetailSchoolSchema>;

/** Minimal shape JobDetailView needs, kept independent of the API schema. */
export const jobDetailViewJobSchema = jobCardJobSchema.extend({
  urgentlyNeeded: z.boolean().nullish(),
  expiresAt: stringSchema().nullish(),
  description: stringSchema().nullish(),
  applyFromUrl: stringSchema().nullish(),
  category: jobDetailCategorySchema.nullish(),
  address: jobDetailAddressSchema.nullish(),
  school: jobDetailSchoolSchema.nullish(),
  similarJobs: z.array(jobCardJobSchema),
  applicantsCount: z.number(),
  /** Whether the signed-in user has applied; drafts don't count. */
  isApplied: z.boolean().nullish(),
});

export type JobDetailViewJob = z.infer<typeof jobDetailViewJobSchema>;
