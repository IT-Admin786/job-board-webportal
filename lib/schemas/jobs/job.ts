import { z } from "zod";

import {
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
} from "@/lib/types";
import { jobAddressApiSchema } from "./address";
import { jobCategoryApiSchema } from "./job-category";
import { jobSchoolApiSchema } from "./school";

/**
 * Raw job row as returned by GET /jobs and GET /jobs/:slug — both endpoints
 * return the same plain columns; only `category`/`address`/`school`/
 * `similarJobs`/`applicantsCount` are unique to the detail endpoint below.
 */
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
  description: z.string().nullish(),
  responsibilities: z.string().nullish(),
  requirements: z.string().nullish(),
  preferredQualifications: z.string().nullish(),
  workSchedule: z.string().nullish(),
  benefits: z.string().nullish(),
  applyFromUrl: z.string().nullish(),
});

export const jobApiDataSchema = z.array(jobApiSchema);

export type ApiJob = z.infer<typeof jobApiSchema>;

/** GET /jobs/:slug — company/address relations are hydrated, unlike the list endpoint. */
export const jobDetailApiSchema = jobApiSchema.extend({
  category: jobCategoryApiSchema.nullish(),
  address: jobAddressApiSchema.nullish(),
  school: jobSchoolApiSchema.nullish(),
  similarJobs: z.array(jobApiSchema),
  applicantsCount: z.number(),
});

export type ApiJobDetail = z.infer<typeof jobDetailApiSchema>;
