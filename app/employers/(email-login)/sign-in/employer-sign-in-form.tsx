"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  GoogleSignInButton,
  InputWithLabel,
  LinkedinSignInButton,
} from "@/components/common";
import { Button } from "@/components/ui";

import {
  employerGoogleLogIn,
  employerLinkedInLogIn,
  sendEmployerOtp,
} from "@/lib/api";
import { PATHS } from "@/lib/constants";
import {
  EmployerSignIn,
  employerSignInDefaultValues,
  employerSignInSchema,
} from "@/lib/schemas";
import { getApiMessage } from "@/lib/utils";

export function EmployerSignInForm() {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<EmployerSignIn>({
    resolver: zodResolver(employerSignInSchema),
    mode: "onTouched",
    defaultValues: employerSignInDefaultValues,
  });

  const onSubmit = async (payload: EmployerSignIn) => {
    const response = await sendEmployerOtp(payload);

    if (response.success) {
      toast.success(getApiMessage(response));
      router.push(
        `${PATHS.EMPLOYER.VERIFY_OTP}?${new URLSearchParams(payload)}`,
      );
    } else {
      toast.error(getApiMessage(response));
    }
  };

  return (
    <>
      <hgroup className="flex flex-col gap-1 text-center">
        <h1 className="text-heading-lg font-bold text-foreground">
          Welcome back
        </h1>
        <p className="text-body-md text-muted-foreground">
          Sign in to your employer account
        </p>
      </hgroup>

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
              label="Work Email"
              required
              description="We'll email you a code to sign in"
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                type: "email",
                autoComplete: "email",
                placeholder: "you@school.edu",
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

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
        <span className="text-body-sm whitespace-nowrap text-muted-foreground">
          or continue with
        </span>
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>

      <div className="flex flex-col gap-2">
        <GoogleSignInButton
          onClick={employerGoogleLogIn}
          disabled={isSubmitting}
        />
        <LinkedinSignInButton
          onClick={employerLinkedInLogIn}
          disabled={isSubmitting}
        />
      </div>

      <p className="text-center text-body-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href={PATHS.EMPLOYER.SIGN_UP}
          className="font-semibold text-primary hover:underline"
        >
          Create one
        </Link>
      </p>
    </>
  );
}
