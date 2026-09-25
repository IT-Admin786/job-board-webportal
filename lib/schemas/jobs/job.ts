import { z } from "zod";

import {
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
} from "@/lib/types";
import { addressApiSchema } from "./address";
import { jobCategoryApiSchema } from "./job-category";
import { schoolApiSchema } from "./school";

export const jobContractTypeSchema = z.enum(JobContractTypeEnum).nullish();
export const jobLocationTypeSchema = z.enum(JobLocationTypeEnum).nullish();
/**
 * Raw job row as returned by GET /jobs and GET /jobs/:slug — both endpoints
 * return the same plain columns, plus a lean `city`/`stateCode` address; only
 * `category`/`school`/`similarJobs`/`applicantsCount`/full `address` are
 * unique to the detail endpoint below.
 */
export const jobApiSchema = z.object({
  jobId: z.string(),
  managerId: z.string().nullish(),
  staffManagerId: z.string().nullish(),
  schoolId: z.string().nullish(),
  jobCategoryId: z.string().nullish(),
  jobProfileId: z.string().nullish(),
  addressId: z.string().nullish(),
  address: addressApiSchema.pick({ city: true, stateCode: true }).nullish(),
  slug: z.string(),
  title: z.string(),
  contractType: jobContractTypeSchema,
  locationType: jobLocationTypeSchema,
  noOfPositions: z.number().nullish(),
  minPay: z.number().nullish(),
  maxPay: z.number().nullish(),
  showPayBy: z.enum(JobPayCycleEnum).nullish(),
  doNotDisclosePay: z.boolean().nullish(),
  paymentCycle: z.enum(JobPayCycleEnum).nullish(),
  urgentlyNeeded: z.boolean().nullish(),
  status: z.string().nullish(),
  expectedHours: z.number().nullish(),
  postedOn: z.string().nullish(),
  expiresAt: z.string().nullish(),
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
  address: addressApiSchema.nullish(),
  school: schoolApiSchema.nullish(),
  similarJobs: z.array(jobApiSchema),
  applicantsCount: z.number(),
});

export type ApiJobDetail = z.infer<typeof jobDetailApiSchema>;

export const jobHomeSearchSchema = z
  .object({
    search: z.string().nullish(),
    coordinates: z.string().nullish(),
    address: z.string().nullish(),
  })
  .superRefine(({ coordinates, search }, ctx) => {
    if (!coordinates && !search) {
      return ctx.addIssue({
        code: "custom",
        message: "Either coordinates or search must be provided",
        path: ["search"],
      });
    }
  });

export type JobHomeSearch = z.input<typeof jobHomeSearchSchema>;
