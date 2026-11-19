import { type DefaultValues } from "react-hook-form";
import { z } from "zod";

import { PASSWORD_RULES } from "@/lib/constants";
import { emailSchema, nameSchema, stringSchema } from "@/lib/schemas/common";

const passwordSchema = PASSWORD_RULES.reduce(
  (schema, rule) =>
    schema.refine(rule.isMet, `Password must have ${rule.label.toLowerCase()}`),
  stringSchema({ name: "Password" }).min(1, "Password is required"),
);

export const candidateSignUpSchema = z
  .object({
    firstName: nameSchema({ name: "First name" }),
    lastName: nameSchema({ name: "Last name" }),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: stringSchema({ name: "Confirm password" }).min(
      1,
      "Please confirm your password",
    ),
    agreedToTerms: z.literal(true, "You must agree to the terms to continue"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type CandidateSignUpInput = z.input<typeof candidateSignUpSchema>;
export type CandidateSignUp = z.infer<typeof candidateSignUpSchema>;

export const candidateSignUpDefaultValues: DefaultValues<CandidateSignUpInput> =
  {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreedToTerms: undefined,
  };
