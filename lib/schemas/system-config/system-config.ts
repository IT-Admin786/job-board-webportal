import { z } from "zod";

export const configApiSchema = z.object({
  configKey: z.string(),
  configValue: z.string(),
  inputType: z.string(),
});

export const configApiSchemaArray = z.array(configApiSchema);

export type ApiConfig = z.infer<typeof configApiSchema>;
