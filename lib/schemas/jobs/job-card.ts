import { z } from "zod";

import { JobContractTypeEnum, JobLocationTypeEnum } from "@/lib/types";
import { addressApiSchema } from "./address";

/** Minimal shape JobCard needs, kept independent of the API schema. */
export const jobCardJobSchema = z.object({
  jobId: z.string(),
  slug: z.string(),
  title: z.string(),
  jobCategoryId: z.string().nullish(),
  contractType: z.enum(JobContractTypeEnum).nullish(),
  locationType: z.enum(JobLocationTypeEnum).nullish(),
  minPay: z.number().nullish(),
  maxPay: z.number().nullish(),
  doNotDisclosePay: z.boolean().nullish(),
  postedOn: z.string().nullish(),
  address: addressApiSchema.pick({ city: true, stateCode: true }).nullish(),
});

export type JobCardJob = z.infer<typeof jobCardJobSchema>;
