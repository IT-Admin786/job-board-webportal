import { z } from "zod";

export const configSchema = z.object({
  IS_AUTH_ENABLED: z.boolean(),
  IS_EMPLOYER_MODULE_ENABLED: z.boolean(),
});

export type Config = z.infer<typeof configSchema>;
