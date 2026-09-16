import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

const apiVersionSchema = z.string().regex(/^v\d+$/);
const urlSchema = z.url().max(2048);

export const env = createEnv({
  server: {
    API_URL: urlSchema,
    API_VER: apiVersionSchema,
  },
  client: {
    NEXT_PUBLIC_API_URL: urlSchema,
    NEXT_PUBLIC_API_VER: apiVersionSchema,
    NEXT_PUBLIC_LOCATIONIQ_ACCESS_TOKEN: z.string().min(1),
    NEXT_PUBLIC_LOCATIONIQ_AUTOCOMPLETE_URL: urlSchema,
  },
  runtimeEnv: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_API_VER: process.env.NEXT_PUBLIC_API_VER,
    NEXT_PUBLIC_LOCATIONIQ_ACCESS_TOKEN:
      process.env.NEXT_PUBLIC_LOCATIONIQ_ACCESS_TOKEN,
    NEXT_PUBLIC_LOCATIONIQ_AUTOCOMPLETE_URL:
      process.env.NEXT_PUBLIC_LOCATIONIQ_AUTOCOMPLETE_URL,
    API_URL: process.env.API_URL,
    API_VER: process.env.API_VER,
  },
});
