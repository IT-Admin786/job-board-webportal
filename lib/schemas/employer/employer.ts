import { z } from "zod";

import { uuidSchema } from "@/lib/schemas/common";
import { contactSchema } from "@/lib/schemas/contact";

/** Response shape for GET /auth/employer/me: a contact plus the school the employer belongs to. */
export const employerSchema = contactSchema.extend({
  schoolId: uuidSchema({ name: "School ID" }).nullish(),
});

export type Employer = z.infer<typeof employerSchema>;
