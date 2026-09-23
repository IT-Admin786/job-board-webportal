import { z } from "zod";

export const configSchema = z.object({
  IS_AUTH_ENABLED: z.boolean(),
  IsEmployer_Module_enabled: z.boolean(),
});

export type Config = z.infer<typeof configSchema>;
