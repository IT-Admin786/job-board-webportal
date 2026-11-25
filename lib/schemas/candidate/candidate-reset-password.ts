import { z } from "zod";

import { passwordSchema, stringSchema } from "@/lib/schemas/common";

export const candidateResetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: stringSchema({ name: "Confirm password" }).min(
      1,
      "Please confirm your password",
    ),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type CandidateResetPassword = z.infer<
  typeof candidateResetPasswordSchema
>;

export const candidateResetPasswordDefaultValues: CandidateResetPassword = {
  password: "",
  confirmPassword: "",
};

export type CandidateResetPasswordPayload = Pick<
  CandidateResetPassword,
  "password"
> & { token: string };
