"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Mail, MailCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { InputWithLabel } from "@/components/common";
import { Logo } from "@/components/layout";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui";

import { forgotPasswordCandidate } from "@/lib/api";
import { PATHS } from "@/lib/constants";
import {
  candidateForgotPasswordSchema,
  type CandidateForgotPassword,
} from "@/lib/schemas";
import { getApiMessage } from "@/lib/utils";
import { useResendCooldown } from "@/hooks";

interface ForgotPasswordProps {
  defaultEmail: string;
}

export function ForgotPassword({ defaultEmail }: ForgotPasswordProps) {
  const [sentToEmail, setSentToEmail] = useState<string | null>(null);
  const [isResending, setIsResending] = useState(false);
  const { canResend, countdown, restartCooldown } = useResendCooldown();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<CandidateForgotPassword>({
    resolver: zodResolver(candidateForgotPasswordSchema),
    mode: "onTouched",
    defaultValues: { email: defaultEmail },
  });

  const sendResetLink = async (payload: CandidateForgotPassword) => {
    const response = await forgotPasswordCandidate(payload);

    if (response.success) {
      toast.success(getApiMessage(response));
    } else {
      toast.error(getApiMessage(response));
    }

    return response.success;
  };

  const onSubmit = async (payload: CandidateForgotPassword) => {
    if (await sendResetLink(payload)) {
      setSentToEmail(payload.email);
      restartCooldown();
    }
  };

  const onResend = async () => {
    if (!sentToEmail) return;

    setIsResending(true);
    const isSent = await sendResetLink({ email: sentToEmail });
    setIsResending(false);

    if (isSent) restartCooldown();
  };

  return (
    <Card padded="md" className="flex w-full max-w-md flex-col gap-5">
      <Logo href={PATHS.HOME} className="self-center" />

      {sentToEmail ? (
        <>
          <CardHeader className="flex flex-col items-center gap-2 text-center">
            <span
              className="flex size-14 items-center justify-center rounded-full bg-success-100 text-success-600"
              aria-hidden="true"
            >
              <MailCheck size={24} />
            </span>
            <CardTitle size="lg" className="font-bold">
              Check your email
            </CardTitle>
            <p className="text-body-md font-normal text-muted-foreground">
              If an account exists for{" "}
              <span className="font-semibold text-foreground">
                {sentToEmail}
              </span>
              , we sent a link to reset your password.
            </p>
          </CardHeader>

          <CardContent className="flex flex-col gap-4">
            <p className="flex items-center justify-center gap-1 text-body-sm">
              <span className="text-muted-foreground">
                Didn&apos;t receive the email?
              </span>
              {canResend ? (
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  loading={isResending}
                  onClick={onResend}
                >
                  Resend link
                </Button>
              ) : (
                <span className="text-muted-foreground" aria-live="polite">
                  Resend in {countdown}
                </span>
              )}
            </p>
            <Button
              type="button"
              variant="link"
              size="sm"
              className="self-center"
              onClick={() => setSentToEmail(null)}
            >
              Use a different email address
            </Button>
          </CardContent>
        </>
      ) : (
        <>
          <CardHeader className="flex flex-col gap-1 text-center">
            <CardTitle size="lg" className="font-bold">
              Forgot your password?
            </CardTitle>
            <p className="text-body-md font-normal text-muted-foreground">
              Enter the email address associated with your account and
              we&apos;ll send you a link to reset your password.
            </p>
          </CardHeader>

          <CardContent>
            <form
              className="flex flex-col gap-4"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
            >
              <Controller
                control={control}
                name="email"
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Email Address"
                    required
                    error={fieldState.error?.message}
                    inputProps={{
                      ...field,
                      type: "email",
                      autoComplete: "email",
                      placeholder: "you@example.com",
                      leadingIcon: <Mail size={18} />,
                      disabled: isSubmitting,
                      invalid: fieldState.invalid,
                    }}
                  />
                )}
              />

              <Button type="submit" fullWidth loading={isSubmitting}>
                Send Reset Link
              </Button>
            </form>
          </CardContent>
        </>
      )}

      <Link
        href={PATHS.CANDIDATE.SIGN_IN}
        className="flex items-center justify-center gap-2 text-body-sm font-semibold text-primary hover:underline"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        Back to Sign In
      </Link>
    </Card>
  );
}
