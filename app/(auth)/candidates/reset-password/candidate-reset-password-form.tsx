"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { PasswordInputWithLabel } from "@/components/common";
import { Logo } from "@/components/layout";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui";

import { resetPasswordCandidate } from "@/lib/api";
import { PATHS } from "@/lib/constants";
import {
  candidateResetPasswordDefaultValues,
  candidateResetPasswordSchema,
  type CandidateResetPassword,
} from "@/lib/schemas";
import { getApiMessage } from "@/lib/utils";

interface CandidateResetPasswordFormProps {
  token: string;
}

export function CandidateResetPasswordForm({
  token,
}: CandidateResetPasswordFormProps) {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<CandidateResetPassword>({
    resolver: zodResolver(candidateResetPasswordSchema),
    mode: "onTouched",
    defaultValues: candidateResetPasswordDefaultValues,
  });

  const onSubmit = async ({ password }: CandidateResetPassword) => {
    const response = await resetPasswordCandidate({ token, password });

    if (response.success) {
      toast.success(getApiMessage(response));
      router.replace(PATHS.CANDIDATE.SIGN_IN);
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
  };

  return (
    <Card padded="md" className="flex w-full max-w-md flex-col gap-5">
      <Logo href={PATHS.HOME} className="self-center" />

      <CardHeader className="flex flex-col gap-1 text-center">
        <CardTitle size="lg" className="font-bold">
          Set a new password
        </CardTitle>
        <p className="text-body-md font-normal text-muted-foreground">
          Choose a new password for your candidate account.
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
            name="password"
            render={({ field, fieldState }) => (
              <PasswordInputWithLabel
                variant="with-rules"
                label="New Password"
                required
                error={fieldState.error?.message}
                inputProps={{
                  ...field,
                  autoComplete: "new-password",
                  placeholder: "Enter a new password",
                  leadingIcon: <Lock size={18} />,
                  disabled: isSubmitting,
                  invalid: fieldState.invalid,
                }}
              />
            )}
          />

          <Controller
            control={control}
            name="confirmPassword"
            render={({ field, fieldState }) => (
              <PasswordInputWithLabel
                label="Confirm New Password"
                required
                error={fieldState.error?.message}
                inputProps={{
                  ...field,
                  autoComplete: "new-password",
                  placeholder: "Confirm your new password",
                  leadingIcon: <Lock size={18} />,
                  disabled: isSubmitting,
                  invalid: fieldState.invalid,
                }}
              />
            )}
          />

          <Button type="submit" fullWidth loading={isSubmitting}>
            Reset Password
          </Button>
        </form>
      </CardContent>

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
