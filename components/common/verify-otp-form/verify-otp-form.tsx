"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { MailCheck } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { OtpInput } from "@/components/common/otp-input";
import { Button, FieldError } from "@/components/ui";

import { OTP_LENGTH, OTP_RESEND_COOLDOWN_IN_SECONDS } from "@/lib/constants";
import {
  verifyOtpDefaultValues,
  verifyOtpSchema,
  type EmailOtpRequest,
  type VerifyOtp,
  type VerifyOtpInput,
} from "@/lib/schemas";
import { getApiMessage } from "@/lib/utils";

interface VerifyOtpFormProps {
  email: string;
  changeEmailHref: Route;
  verifyOtp: (payload: EmailOtpRequest & VerifyOtp) => Promise<ApiResponse>;
  resendOtp: (payload: EmailOtpRequest) => Promise<ApiResponse>;
  onVerified: () => void;
}

export function VerifyOtpForm({
  email,
  changeEmailHref,
  verifyOtp,
  resendOtp,
  onVerified,
}: VerifyOtpFormProps) {
  const [secondsUntilResend, setSecondsUntilResend] = useState(
    OTP_RESEND_COOLDOWN_IN_SECONDS,
  );
  const [isResending, setIsResending] = useState(false);
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
  } = useForm<VerifyOtpInput, unknown, VerifyOtp>({
    resolver: zodResolver(verifyOtpSchema),
    mode: "onSubmit",
    defaultValues: verifyOtpDefaultValues,
  });

  useEffect(() => {
    if (secondsUntilResend <= 0) return;

    const timeout = setTimeout(
      () => setSecondsUntilResend((seconds) => seconds - 1),
      1000,
    );

    return () => clearTimeout(timeout);
  }, [secondsUntilResend]);

  const onSubmit = async ({ otp }: VerifyOtp) => {
    const response = await verifyOtp({ email, otp });

    if (response.success) {
      toast.success(getApiMessage(response));
      onVerified();
    } else {
      toast.error(getApiMessage(response));
      reset(verifyOtpDefaultValues);
    }
  };

  const onResend = async () => {
    setIsResending(true);
    const response = await resendOtp({ email });
    setIsResending(false);

    if (response.success) {
      toast.success(getApiMessage(response));
      reset(verifyOtpDefaultValues);
      setSecondsUntilResend(OTP_RESEND_COOLDOWN_IN_SECONDS);
    } else {
      toast.error(getApiMessage(response));
    }
  };

  const otpErrorMessage =
    errors.otp?.message ?? errors.otp?.find?.((error) => error)?.message;

  const resendCountdown = `${Math.floor(secondsUntilResend / 60)}:${String(
    secondsUntilResend % 60,
  ).padStart(2, "0")}`;

  return (
    <>
      <hgroup className="flex flex-col items-center gap-2 text-center">
        <span
          className="flex size-14 items-center justify-center rounded-full bg-success-100 text-success-600"
          aria-hidden="true"
        >
          <MailCheck size={24} />
        </span>
        <h1 className="text-heading-lg font-bold text-foreground">
          Verify your email address
        </h1>
        <p className="text-body-md text-muted-foreground">
          We sent a {OTP_LENGTH}-digit code to{" "}
          <span className="font-semibold text-foreground">{email}</span>
        </p>
      </hgroup>

      <form
        className="flex flex-col items-center gap-5"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <Controller
          control={control}
          name="otp"
          render={({ field, fieldState }) => (
            <div className="flex flex-col items-center gap-2">
              <OtpInput
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                disabled={isSubmitting}
                invalid={fieldState.invalid}
              />
              {otpErrorMessage && <FieldError>{otpErrorMessage}</FieldError>}
            </div>
          )}
        />

        <Button type="submit" fullWidth loading={isSubmitting}>
          Verify Email
        </Button>

        <p className="flex items-center gap-1 text-body-sm">
          <span className="text-muted-foreground">
            Didn&apos;t receive a code?
          </span>
          {secondsUntilResend > 0 ? (
            <span className="text-muted-foreground" aria-live="polite">
              Resend in {resendCountdown}
            </span>
          ) : (
            <Button
              type="button"
              variant="link"
              size="sm"
              loading={isResending}
              onClick={onResend}
            >
              Resend code
            </Button>
          )}
        </p>
      </form>

      <Link
        href={changeEmailHref}
        className="self-center text-body-sm font-semibold text-primary hover:underline"
      >
        Use a different email address
      </Link>
    </>
  );
}
