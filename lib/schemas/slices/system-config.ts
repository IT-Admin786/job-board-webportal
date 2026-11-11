import { z } from "zod";

import { numberSchema } from "@/lib/schemas";

export const configSchema = z.object({
  TOTAL_WORKING_HOURS_IN_AMERICAN_YEAR: numberSchema(),
  JOB_EXPIRING_SOON_DAYS: numberSchema(),
});

export type Config = z.infer<typeof configSchema>;
