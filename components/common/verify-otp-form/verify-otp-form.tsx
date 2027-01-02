"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { MailCheck } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { OtpInput } from "@/components/common/otp-input";
import { Button, CardHeader, CardTitle, FieldError } from "@/components/ui";

import { OTP_LENGTH } from "@/lib/constants";
import {
  verifyOtpDefaultValues,
  verifyOtpSchema,
  type EmailOtpRequest,
  type VerifyOtp,
  type VerifyOtpInput,
} from "@/lib/schemas";
import { getApiMessage, isNonEmptyString } from "@/lib/utils";
import { useResendCooldown } from "@/hooks";

interface VerifyOtpFormProps {
  email: string;
  changeEmailHref?: Route;
  title?: ReactNode;
  description?: ReactNode;
  submitLabel?: string;
  verifyOtp: (payload: EmailOtpRequest & VerifyOtp) => Promise<ApiResponse>;
  resendOtp: (payload: EmailOtpRequest) => Promise<ApiResponse>;
  onVerified: () => void | Promise<void>;
  /** For when `onVerified` shows its own success message. */
  hideSuccessToast?: boolean;
}

export function VerifyOtpForm({
  email,
  changeEmailHref,
  title = "Verify your email address",
  description,
  submitLabel = "Verify Email",
  verifyOtp,
  resendOtp,
  onVerified,
  hideSuccessToast = false,
}: VerifyOtpFormProps) {
  const { canResend, countdown, restartCooldown } = useResendCooldown();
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

  const onSubmit = async ({ otp }: VerifyOtp) => {
    const response = await verifyOtp({ email, otp });

    if (response.success) {
      if (!hideSuccessToast) {
        toast.success(getApiMessage(response));
      }

      await onVerified();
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
      restartCooldown();
    } else {
      toast.error(getApiMessage(response));
    }
  };

  const otpErrorMessage =
    errors.otp?.message ?? errors.otp?.find?.((error) => error)?.message;

  return (
    <>
      <CardHeader className="flex flex-col items-center gap-2 text-center">
        <span
          className="flex size-14 items-center justify-center rounded-full bg-success-100 text-success-600"
          aria-hidden="true"
        >
          <MailCheck size={24} />
        </span>
        <CardTitle size="lg" className="font-bold">
          {title}
        </CardTitle>
        <p className="text-body-md font-normal text-muted-foreground">
          {description ?? (
            <>
              We sent a {OTP_LENGTH}-digit code to{" "}
              <span className="font-semibold text-foreground">{email}</span>
            </>
          )}
        </p>
      </CardHeader>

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
              {isNonEmptyString(otpErrorMessage) && (
                <FieldError>{otpErrorMessage}</FieldError>
              )}
            </div>
          )}
        />

        <Button type="submit" fullWidth loading={isSubmitting}>
          {submitLabel}
        </Button>

        <p className="flex items-center gap-1 text-body-sm">
          <span className="text-muted-foreground">
            Didn&apos;t receive a code?
          </span>
          {!canResend ? (
            <span className="text-muted-foreground" aria-live="polite">
              Resend in {countdown}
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

      {isNonEmptyString(changeEmailHref) && (
        <Link
          href={changeEmailHref}
          className="self-center text-body-sm font-semibold text-primary hover:underline"
        >
          Use a different email address
        </Link>
      )}
    </>
  );
}
