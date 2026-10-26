import { z } from "zod";

import { contactSchema } from "@/lib/schemas/contact";

export const authSchema = z.object({
  contact: contactSchema.nullish(),
});

export type Auth = z.infer<typeof authSchema>;
