"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { InputWithLabel } from "@/components/common";
import { Button, Checkbox, FieldError } from "@/components/ui";

import { signUpCandidate } from "@/lib/api";
import { PATHS } from "@/lib/constants";
import {
  CandidateSignUp,
  candidateSignUpDefaultValues,
  CandidateSignUpInput,
  candidateSignUpSchema,
} from "@/lib/schemas";
import { getApiMessage } from "@/lib/utils";
import { PasswordRuleList } from "./password-rule-list";

export function CandidateSignUpForm() {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<CandidateSignUpInput, unknown, CandidateSignUp>({
    resolver: zodResolver(candidateSignUpSchema),
    mode: "onTouched",
    defaultValues: candidateSignUpDefaultValues,
  });

  const password = useWatch({ control, name: "password" }) ?? "";

  const onSubmit = async ({
    confirmPassword: _confirmPassword,
    agreedToTerms: _agreedToTerms,
    ...payload
  }: CandidateSignUp) => {
    const response = await signUpCandidate(payload);

    if (response.success) {
      toast.success(getApiMessage(response));
      router.replace(PATHS.CANDIDATE.SIGN_IN);
    } else {
      toast.error(getApiMessage(response));
    }
  };

  return (
    <>
      <hgroup className="flex flex-col gap-1 text-center">
        <h1 className="text-heading-lg font-bold text-foreground">
          Create your candidate account
        </h1>
        <p className="text-body-md text-muted-foreground">
          Start applying to jobs in your community.
        </p>
      </hgroup>

      <form
        className="flex flex-col gap-4"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Controller
            control={control}
            name="firstName"
            render={({ field, fieldState }) => (
              <InputWithLabel
                label="First Name"
                required
                error={fieldState.error?.message}
                inputProps={{
                  ...field,
                  autoComplete: "given-name",
                  placeholder: "Jordan",
                  disabled: isSubmitting,
                  invalid: fieldState.invalid,
                }}
              />
            )}
          />

          <Controller
            control={control}
            name="lastName"
            render={({ field, fieldState }) => (
              <InputWithLabel
                label="Last Name"
                required
                error={fieldState.error?.message}
                inputProps={{
                  ...field,
                  autoComplete: "family-name",
                  placeholder: "Mitchell",
                  disabled: isSubmitting,
                  invalid: fieldState.invalid,
                }}
              />
            )}
          />
        </div>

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
                autoComplete: "new-password",
                placeholder: "Enter your password",
                leadingIcon: <Lock size={18} />,
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <PasswordRuleList password={password} />

        <Controller
          control={control}
          name="confirmPassword"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Confirm Password"
              required
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                type: "password",
                autoComplete: "new-password",
                placeholder: "Confirm your password",
                leadingIcon: <Lock size={18} />,
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="agreedToTerms"
          render={({ field: { value, onChange, ...field }, fieldState }) => (
            <div>
              <Checkbox
                {...field}
                label="I agree to the Terms of Service and Privacy Policy"
                checked={Boolean(value)}
                onChange={(event) => onChange(event.target.checked)}
                disabled={isSubmitting}
                aria-invalid={fieldState.invalid || undefined}
              />
              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </div>
          )}
        />

        <Button type="submit" fullWidth loading={isSubmitting}>
          Create Account
        </Button>
      </form>

      <p className="text-center text-body-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href={PATHS.CANDIDATE.SIGN_IN}
          className="font-semibold text-primary hover:underline"
        >
          Sign in
        </Link>
      </p>
    </>
  );
}
