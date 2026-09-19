import { z } from "zod";

/** Response shape for GET /global/metrics. */
export const globalMetricsApiSchema = z.object({
  openRoles: z.number(),
  localEmployers: z.number(),
  candidatesHired: z.number(),
});

export type ApiGlobalMetrics = z.infer<typeof globalMetricsApiSchema>;
