import { z } from "zod";

import {
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
} from "@/lib/types";

/** Raw job row as returned by GET /jobs — no company/address relations are joined. */
export const jobApiSchema = z.object({
  jobId: z.string(),
  slug: z.string(),
  title: z.string(),
  contractType: z.enum(JobContractTypeEnum).nullish(),
  locationType: z.enum(JobLocationTypeEnum).nullish(),
  minPay: z.number().nullish(),
  maxPay: z.number().nullish(),
  doNotDisclosePay: z.boolean().nullish(),
  paymentCycle: z.enum(JobPayCycleEnum).nullish(),
  postedOn: z.string().nullish(),
  featured: z.boolean(),
});

export const jobApiDataSchema = z.array(jobApiSchema);

export type ApiJob = z.infer<typeof jobApiSchema>;

export const jobCategoryApiSchema = z.object({
  jobCategoryId: z.string(),
  name: z.string(),
});

export const jobAddressApiSchema = z.object({
  addressLine1: z.string().nullish(),
  addressLine2: z.string().nullish(),
  city: z.string(),
  state: z.string(),
  stateCode: z.string(),
  country: z.string(),
  zipCode: z.string(),
});

export const jobSchoolApiSchema = z.object({
  schoolId: z.string(),
  name: z.string(),
  logoUrl: z.string().nullish(),
  website: z.string().nullish(),
});

/** GET /jobs/:slug — company/address relations are hydrated, unlike the list endpoint. */
export const jobDetailApiSchema = jobApiSchema.extend({
  description: z.string().nullish(),
  responsibilities: z.string().nullish(),
  requirements: z.string().nullish(),
  preferredQualifications: z.string().nullish(),
  workSchedule: z.string().nullish(),
  benefits: z.string().nullish(),
  applyFromUrl: z.string().nullish(),
  category: jobCategoryApiSchema.nullish(),
  address: jobAddressApiSchema.nullish(),
  school: jobSchoolApiSchema.nullish(),
  similarJobs: z.array(jobApiSchema),
  applicantsCount: z.number(),
});

export type ApiJobDetail = z.infer<typeof jobDetailApiSchema>;
export const jobCategorySchema = z.object({
  jobCategoryId: z.string(),
  name: z.string(),
  deactivatedAt: z.string().nullish(),
  imageURL: z.string().nullish(),
});

// 2. Array schema for API responses
export const jobCategoriesSchema = z.array(jobCategorySchema);

// 3. Infer Types
export type JobCategory = z.infer<typeof jobCategorySchema>;
export type ApiJobCategoryList = z.infer<typeof jobCategoriesSchema>;
