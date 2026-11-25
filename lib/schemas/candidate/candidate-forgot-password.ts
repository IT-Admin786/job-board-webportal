import { z } from "zod";

import { emailSchema } from "@/lib/schemas/common";

export const candidateForgotPasswordSchema = z.object({
  email: emailSchema,
});

export type CandidateForgotPassword = z.infer<
  typeof candidateForgotPasswordSchema
>;

export const candidateForgotPasswordDefaultValues: CandidateForgotPassword = {
  email: "",
};
