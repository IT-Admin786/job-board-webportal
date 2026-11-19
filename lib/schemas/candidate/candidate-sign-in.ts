import { z } from "zod";

import { emailSchema, stringSchema } from "@/lib/schemas/common";

export const candidateSignInSchema = z.object({
  email: emailSchema,
  password: stringSchema({ name: "Password" }).min(1, "Password is required"),
  rememberMe: z.boolean(),
});

export type CandidateSignIn = z.infer<typeof candidateSignInSchema>;

export const candidateSignInDefaultValues: CandidateSignIn = {
  email: "",
  password: "",
  rememberMe: false,
};

export const candidateSingInPayloadSchema = candidateSignInSchema.omit({
  rememberMe: true,
});
export type candidateSignInPayload = z.infer<
  typeof candidateSingInPayloadSchema
>;
