"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { InputWithLabel } from "@/components/common";
import { GoogleIcon, LinkedinIcon } from "@/components/icons";
import { Button, Checkbox } from "@/components/ui";

import {
  CandidateGoogleLogIn,
  CandidateLinkedInLogIn,
  signInCandidate,
} from "@/lib/api";
import { PATHS } from "@/lib/constants";
import {
  CandidateSignIn,
  candidateSignInDefaultValues,
  candidateSignInSchema,
} from "@/lib/schemas";
import { getApiMessage } from "@/lib/utils";

interface CandidateSignInFormProps {
  oauthError?: string;
}

export function CandidateSignInForm({ oauthError }: CandidateSignInFormProps) {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<CandidateSignIn>({
    resolver: zodResolver(candidateSignInSchema),
    mode: "onTouched",
    defaultValues: candidateSignInDefaultValues,
  });

  const onSubmit = async (payload: CandidateSignIn) => {
    const response = await signInCandidate(payload);

    if (response.success) {
      toast.success(getApiMessage(response));
      router.push(PATHS.HOME);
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
          Sign in to your candidate account
        </p>
      </hgroup>

      {oauthError && (
        <p
          role="alert"
          className="flex items-center gap-2 rounded-lg bg-destructive-subtle px-4 py-3 text-body-sm text-destructive-subtle-foreground"
        >
          <CircleAlert size={16} aria-hidden="true" className="shrink-0" />
          {oauthError}
        </p>
      )}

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

        <Controller
          control={control}
          name="password"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Password"
              required
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                type: "password",
                autoComplete: "current-password",
                placeholder: "Enter your password",
                leadingIcon: <Lock size={18} />,
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="rememberMe"
          render={({ field: { value, onChange, ...field } }) => (
            <Checkbox
              {...field}
              label="Remember me"
              checked={value}
              onChange={(event) => onChange(event.target.checked)}
              disabled={isSubmitting}
            />
          )}
        />

        <Button
          type="submit"
          fullWidth
          loading={isSubmitting}
          className="cursor-pointer"
        >
          Sign In
        </Button>
      </form>
      <div className="flex flex-col gap-2">
        <div
          className="flex justify-center items-center gap-2 border border-border p-3 rounded-xl font-semibold hover:bg-muted cursor-pointer"
          onClick={CandidateGoogleLogIn}
        >
          Continue With Google <GoogleIcon size={18} />{" "}
        </div>
        <div
          className="flex justify-center items-center gap-2 border border-border p-3 rounded-xl font-semibold hover:bg-muted cursor-pointer"
          onClick={CandidateLinkedInLogIn}
        >
          Continue With LinkedIn <LinkedinIcon size={18} />
        </div>
      </div>
      <p className="text-center text-body-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href={PATHS.CANDIDATE.SIGN_UP}
          className="font-semibold text-primary hover:underline"
        >
          Create one
        </Link>
      </p>
    </>
  );
}
