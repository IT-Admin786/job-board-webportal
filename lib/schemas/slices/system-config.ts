import { z } from "zod";

import { numberSchema } from "@/lib/schemas";

export const configSchema = z.object({
  TOTAL_WORKING_HOURS_IN_AMERICAN_YEAR: numberSchema(),
});

export type Config = z.infer<typeof configSchema>;
