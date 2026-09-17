import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

const apiVersionSchema = z.string().regex(/^v\d+$/);
const urlSchema = z.url().max(2048);

export const env = createEnv({
  server: {
    API_URL: urlSchema,
    API_VER: apiVersionSchema,
    LOCATIONIQ_ACCESS_TOKEN: z.string().min(1),
    LOCATIONIQ_AUTOCOMPLETE_URL: urlSchema,
  },
  client: {
    NEXT_PUBLIC_API_URL: urlSchema,
    NEXT_PUBLIC_API_VER: apiVersionSchema,
  },
  runtimeEnv: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_API_VER: process.env.NEXT_PUBLIC_API_VER,
    API_URL: process.env.API_URL,
    API_VER: process.env.API_VER,
    LOCATIONIQ_ACCESS_TOKEN: process.env.LOCATIONIQ_ACCESS_TOKEN,
    LOCATIONIQ_AUTOCOMPLETE_URL: process.env.LOCATIONIQ_AUTOCOMPLETE_URL,
  },
});
