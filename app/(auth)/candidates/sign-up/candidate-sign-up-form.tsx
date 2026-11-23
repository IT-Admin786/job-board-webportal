"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { InputWithLabel, PasswordInputWithLabel } from "@/components/common";
import { GoogleIcon, LinkedinIcon } from "@/components/icons";
import { Logo } from "@/components/layout";
import { Button, Card, CardHeader, CardTitle } from "@/components/ui";

import {
  CandidateGoogleLogIn,
  CandidateLinkedInLogIn,
  signUpCandidate,
} from "@/lib/api";
import { PATHS } from "@/lib/constants";
import {
  CandidateSignUp,
  candidateSignUpDefaultValues,
  CandidateSignUpInput,
  candidateSignUpSchema,
} from "@/lib/schemas";
import { getApiMessage } from "@/lib/utils";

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

  const onSubmit = async ({
    confirmPassword: _confirmPassword,
    ...payload
  }: CandidateSignUp) => {
    const response = await signUpCandidate(payload);

    if (response.success) {
      toast.success(getApiMessage(response));
      router.replace(
        `${PATHS.CANDIDATE.CHECK_EMAIL}?${new URLSearchParams({ email: payload.email })}`,
      );
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
  };

  return (
    <Card padded="md" className="flex w-full max-w-2xl flex-col gap-4">
      <Logo href={PATHS.HOME} className="self-center" />
      <CardHeader className="flex flex-col gap-1 text-center">
        <CardTitle className="text-heading-lg font-bold">
          Create your candidate account
        </CardTitle>
        <p className="text-body-md font-normal text-muted-foreground">
          Start applying to jobs in your community.
        </p>
      </CardHeader>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Button
          type="button"
          variant="ghost"
          fullWidth
          leadingIcon={<GoogleIcon size={18} />}
          className="text-foreground"
          onClick={CandidateGoogleLogIn}
        >
          Continue with Google
        </Button>
        <Button
          type="button"
          variant="ghost"
          fullWidth
          leadingIcon={<LinkedinIcon size={18} />}
          className="text-foreground"
          onClick={CandidateLinkedInLogIn}
        >
          Continue with LinkedIn
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
        <span className="whitespace-nowrap text-body-sm text-muted-foreground">
          or continue with email
        </span>
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>

      <form
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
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
                placeholder: "Mitchell",
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />
        <Controller
          control={control}
          name="mobile"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Phone Number"
              required
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                type: "phone",
                placeholder: "555-555-0199",
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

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
            <PasswordInputWithLabel
              variant="with-rules"
              label="Password"
              required
              error={fieldState.error?.message}
              inputProps={{
                ...field,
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
          name="confirmPassword"
          render={({ field, fieldState }) => (
            <PasswordInputWithLabel
              label="Confirm Password"
              required
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                placeholder: "Confirm your password",
                leadingIcon: <Lock size={18} />,
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />
        <Button
          type="submit"
          fullWidth
          loading={isSubmitting}
          className="sm:col-span-2"
        >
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
    </Card>
  );
}

//  <Controller
//           control={control}
//           name="agreedToTerms"
//           render={({ field: { value, onChange, ...field }, fieldState }) => (
//             <div className="sm:col-span-2">
//               <Checkbox
//                 {...field}
//                 label="I agree to the Terms of Service and Privacy Policy"
//                 checked={Boolean(value)}
//                 onChange={(event) => onChange(event.target.checked)}
//                 disabled={isSubmitting}
//                 aria-invalid={fieldState.invalid || undefined}
//               />
//               {fieldState.error && (
//                 <FieldError>{fieldState.error.message}</FieldError>
//               )}
//             </div>
//           )}
//         />
