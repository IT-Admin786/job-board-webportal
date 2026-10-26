import { z } from "zod";

import { OTP_LENGTH } from "@/lib/constants";
import { emailSchema, numberSchema, stringSchema } from "@/lib/schemas/common";

export const employerSignInSchema = z.object({
  email: emailSchema,
});

export type EmployerSignIn = z.infer<typeof employerSignInSchema>;

export const employerSignInDefaultValues: EmployerSignIn = {
  email: "",
};

const otpErrorMessage = `Enter the ${OTP_LENGTH}-digit code`;

const otpDigitSchema = stringSchema({ name: "Verification code" })
  .min(1, otpErrorMessage)
  .pipe(
    numberSchema({ name: "Verification code" })
      .int(otpErrorMessage)
      .min(0, otpErrorMessage)
      .max(9, otpErrorMessage),
  );

export const employerVerifyOtpSchema = z.object({
  otp: z.array(otpDigitSchema).length(OTP_LENGTH, otpErrorMessage),
});

export type EmployerVerifyOtpInput = z.input<typeof employerVerifyOtpSchema>;

export type EmployerVerifyOtp = z.output<typeof employerVerifyOtpSchema>;

export const employerVerifyOtpDefaultValues: EmployerVerifyOtpInput = {
  otp: Array.from({ length: OTP_LENGTH }, () => ""),
};
