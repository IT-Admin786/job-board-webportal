import { z } from "zod";

export const jobContractTypeSchema = z.enum([
  "full_time",
  "part_time",
  "contract",
  "temporary",
  "internship",
]);

export const jobLocationTypeSchema = z.enum(["remote", "on_site", "hybrid"]);

export const jobPayCycleSchema = z.enum([
  "hourly",
  "daily",
  "weekly",
  "monthly",
  "yearly",
]);

/** Raw job row as returned by GET /jobs — no company/address relations are joined. */
export const jobApiSchema = z.object({
  jobId: z.string(),
  title: z.string(),
  contractType: jobContractTypeSchema.nullish(),
  locationType: jobLocationTypeSchema.nullish(),
  minPay: z.number().nullish(),
  maxPay: z.number().nullish(),
  doNotDisclosePay: z.boolean().nullish(),
  paymentCycle: jobPayCycleSchema.nullish(),
  postedOn: z.string().nullish(),
  featured: z.boolean(),
});

export const jobApiDataSchema = z.array(jobApiSchema);

export type ApiJob = z.infer<typeof jobApiSchema>;
export type ApiJobContractType = z.infer<typeof jobContractTypeSchema>;
export type ApiJobLocationType = z.infer<typeof jobLocationTypeSchema>;
export type ApiJobPayCycle = z.infer<typeof jobPayCycleSchema>;
