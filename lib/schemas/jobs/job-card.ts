import { z } from "zod";

import { JobContractTypeEnum, JobLocationTypeEnum } from "@/lib/types";

/** Minimal shape JobCard needs, kept independent of the API schema. */
export const jobCardJobSchema = z.object({
  jobId: z.string(),
  slug: z.string(),
  title: z.string(),
  contractType: z.enum(JobContractTypeEnum).nullish(),
  locationType: z.enum(JobLocationTypeEnum).nullish(),
  minPay: z.number().nullish(),
  maxPay: z.number().nullish(),
  doNotDisclosePay: z.boolean().nullish(),
  postedOn: z.string().nullish(),
});

export type JobCardJob = z.infer<typeof jobCardJobSchema>;
