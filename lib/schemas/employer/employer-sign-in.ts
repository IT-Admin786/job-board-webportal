import { z } from "zod";

import { DIGITS_ONLY_REGEX, OTP_LENGTH } from "@/lib/constants";
import { emailSchema, stringSchema } from "@/lib/schemas/common";

export const employerSignInSchema = z.object({
  email: emailSchema,
});

export type EmployerSignIn = z.infer<typeof employerSignInSchema>;

export const employerSignInDefaultValues: EmployerSignIn = {
  email: "",
};

export const employerVerifyOtpSchema = z.object({
  otp: stringSchema({ name: "Verification code" })
    .length(OTP_LENGTH, `Enter the ${OTP_LENGTH}-digit code`)
    .regex(DIGITS_ONLY_REGEX, "Verification code must contain only digits"),
});

export type EmployerVerifyOtp = z.infer<typeof employerVerifyOtpSchema>;

export const employerVerifyOtpDefaultValues: EmployerVerifyOtp = {
  otp: "",
};
