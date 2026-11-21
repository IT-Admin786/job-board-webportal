import { z } from "zod";

import { emailSchema } from "@/lib/schemas/common";

export const employerSignInSchema = z.object({
  email: emailSchema,
});

export type EmployerSignIn = z.infer<typeof employerSignInSchema>;

export const employerSignInDefaultValues: EmployerSignIn = {
  email: "",
};
