import { type DefaultValues } from "react-hook-form";
import { z } from "zod";

import {
  emailSchema,
  mobileSchema,
  nameSchema,
  passwordSchema,
  stringSchema,
} from "@/lib/schemas/common";

export const candidateSignUpSchema = z
  .object({
    firstName: nameSchema({ name: "First name" }),
    lastName: nameSchema({ name: "Last name" }),
    email: emailSchema,
    mobile: mobileSchema({ name: "Phone Number" }).min(
      1,
      "Phone Number is required",
    ),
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

export type CandidateSignUpInput = z.input<typeof candidateSignUpSchema>;
export type CandidateSignUp = z.infer<typeof candidateSignUpSchema>;

export const candidateSignUpDefaultValues: DefaultValues<CandidateSignUpInput> =
  {
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  };
