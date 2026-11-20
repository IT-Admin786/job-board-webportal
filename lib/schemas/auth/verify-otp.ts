import { z } from "zod";

import { OTP_LENGTH } from "@/lib/constants";
import { emailSchema, numberSchema, stringSchema } from "@/lib/schemas/common";

export const emailOtpRequestSchema = z.object({
  email: emailSchema,
});

export type EmailOtpRequest = z.infer<typeof emailOtpRequestSchema>;

export const emailOtpRequestDefaultValues: EmailOtpRequest = {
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

export const verifyOtpSchema = z.object({
  otp: z.array(otpDigitSchema).length(OTP_LENGTH, otpErrorMessage),
});

export type VerifyOtpInput = z.input<typeof verifyOtpSchema>;

export type VerifyOtp = z.output<typeof verifyOtpSchema>;

export const verifyOtpDefaultValues: VerifyOtpInput = {
  otp: Array.from({ length: OTP_LENGTH }, () => ""),
};

export type VerifyEmailOtpPayload = EmailOtpRequest & { otp: number };
