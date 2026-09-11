import { z } from "zod";

import {
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
} from "@/lib/types";

/** Raw job row as returned by GET /jobs — no company/address relations are joined. */
export const jobApiSchema = z.object({
  jobId: z.string(),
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
