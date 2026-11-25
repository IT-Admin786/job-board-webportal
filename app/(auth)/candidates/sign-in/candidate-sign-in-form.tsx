"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CircleAlert, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { InputWithLabel, PasswordInputWithLabel } from "@/components/common";
import { GoogleIcon, LinkedinIcon } from "@/components/icons";
import { Logo } from "@/components/layout";
import { Button, Card, CardHeader, CardTitle } from "@/components/ui";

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
  emailSchema,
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

  const email = useWatch({ control, name: "email" });
  const forgotPasswordHref = {
    pathname: PATHS.CANDIDATE.FORGOT_PASSWORD,
    query: emailSchema.safeParse(email).success ? { email } : undefined,
  };

  const onSubmit = async (payload: CandidateSignIn) => {
    const response = await signInCandidate(payload);

    if (response.success) {
      toast.success(getApiMessage(response));
      router.replace(PATHS.HOME);
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
  };
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <Card padded="md" className="flex w-full max-w-md flex-col gap-5">
        <Logo href={PATHS.HOME} className="self-center" />
        <CardHeader className="flex flex-col gap-1 text-center">
          <CardTitle size="lg" className="font-bold">
            Welcome back
          </CardTitle>
          <p className="text-body-md font-normal text-muted-foreground">
            Sign in to your candidate account
          </p>
        </CardHeader>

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
              <PasswordInputWithLabel
                label="Password"
                required
                error={fieldState.error?.message}
                inputProps={{
                  ...field,
                  autoComplete: "current-password",
                  placeholder: "Enter your password",
                  leadingIcon: <Lock size={18} />,
                  disabled: isSubmitting,
                  invalid: fieldState.invalid,
                }}
              />
            )}
          />
          <Link
            href={forgotPasswordHref}
            className="self-end text-body-sm font-semibold text-primary hover:underline"
          >
            Forgot Password?
          </Link>
          <Button
            type="submit"
            fullWidth
            loading={isSubmitting}
            className="cursor-pointer"
          >
            Sign In
          </Button>
          <Button
            href={PATHS.CANDIDATE.EMAIL_SIGN_IN}
            variant="secondary"
            fullWidth
            leadingIcon={<Mail size={18} />}
          >
            Email me a sign-in code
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
      </Card>
      <p
        className="flex justify-center items-center text-primary cursor-pointer hover:underline"
        onClick={() => router.push(PATHS.EMPLOYER.SIGN_IN)}
      >
        Hiring? Sign in to the employer portal <ArrowRight size={14} />
      </p>
    </div>
  );
}
