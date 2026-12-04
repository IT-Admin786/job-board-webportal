import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

const stringSchema = z.string().trim();
const apiVersionSchema = stringSchema.regex(/^v\d+$/);
const urlSchema = z.url().max(2048);
const numberSchema = z.coerce.number<string>();

export const env = createEnv({
  server: {
    API_URL: urlSchema,
    API_VER: apiVersionSchema,
    REVALIDATE_SECRET: stringSchema.min(32).optional(),
  },
  client: {
    NEXT_PUBLIC_API_URL: urlSchema,
    NEXT_PUBLIC_API_VER: apiVersionSchema,
    NEXT_PUBLIC_GOOGLE_MAP_SEARCH_URL: urlSchema.default(
      "https://www.google.com/maps/search",
    ),
    NEXT_PUBLIC_GOOGLE_MAP_SEARCH_URL_VER: numberSchema.default(1),
  },

  runtimeEnv: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_API_VER: process.env.NEXT_PUBLIC_API_VER,
    NEXT_PUBLIC_GOOGLE_MAP_SEARCH_URL:
      process.env.NEXT_PUBLIC_GOOGLE_MAP_SEARCH_URL,
    NEXT_PUBLIC_GOOGLE_MAP_SEARCH_URL_VER:
      process.env.NEXT_PUBLIC_GOOGLE_MAP_SEARCH_URL_VER,
    API_URL: process.env.API_URL,
    API_VER: process.env.API_VER,
    REVALIDATE_SECRET: process.env.REVALIDATE_SECRET,
  },
});
