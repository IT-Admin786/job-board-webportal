"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { InputWithLabel } from "@/components/common";
import { Logo } from "@/components/layout";
import { Button, Card, CardHeader, CardTitle } from "@/components/ui";

import { sendCandidateOtp } from "@/lib/api";
import { PATHS } from "@/lib/constants";
import {
  emailOtpRequestDefaultValues,
  emailOtpRequestSchema,
  type EmailOtpRequest,
} from "@/lib/schemas";
import { getApiMessage } from "@/lib/utils";

export function CandidateEmailSignInForm() {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<EmailOtpRequest>({
    resolver: zodResolver(emailOtpRequestSchema),
    mode: "onTouched",
    defaultValues: emailOtpRequestDefaultValues,
  });

  const onSubmit = async (payload: EmailOtpRequest) => {
    const response = await sendCandidateOtp(payload);

    if (response.success) {
      toast.success(getApiMessage(response));
      router.push(
        `${PATHS.CANDIDATE.VERIFY_OTP}?${new URLSearchParams(payload)}`,
      );
    } else {
      toast.error(getApiMessage(response));
    }
  };

  return (
    <Card padded="md" className="flex w-full max-w-md flex-col gap-5">
      <Logo href={PATHS.HOME} className="self-center" />
      <CardHeader className="flex flex-col gap-1 text-center">
        <CardTitle className="text-heading-lg font-bold">
          Sign in without a password
        </CardTitle>
        <p className="text-body-md font-normal text-muted-foreground">
          We&apos;ll email you a code to sign in to your candidate account
        </p>
      </CardHeader>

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
              label="Email"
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
          Send Code
        </Button>
      </form>

      <div className="flex flex-col items-center gap-2 text-body-sm">
        <Link
          href={PATHS.CANDIDATE.SIGN_IN}
          className="font-semibold text-primary hover:underline"
        >
          Sign in with password instead
        </Link>
        <p className="text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link
            href={PATHS.CANDIDATE.SIGN_UP}
            className="font-semibold text-primary hover:underline"
          >
            Create one
          </Link>
        </p>
      </div>
    </Card>
  );
}
