import { z } from "zod";

import { numberSchema } from "@/lib/schemas";

export const configSchema = z.object({
  IS_AUTH_ENABLED: z.boolean(),
  TOTAL_WORKING_HOURS_IN_AMERICAN_YEAR: numberSchema(),
  IS_EMPLOYER_MODULE_ENABLED: z.boolean(),
});

export type Config = z.infer<typeof configSchema>;
