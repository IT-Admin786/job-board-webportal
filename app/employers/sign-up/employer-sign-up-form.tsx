"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { subYears } from "date-fns";
import { Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  DatePicker,
  GoogleSignInButton,
  InputWithLabel,
  LinkedinSignInButton,
  SelectWithLabel,
} from "@/components/common";
import { LinkedinIcon } from "@/components/icons";
import { Button, Checkbox, FieldError } from "@/components/ui";

import {
  employerGoogleLogIn,
  employerLinkedInLogIn,
  signUpEmployer,
} from "@/lib/api";
import {
  DateFormat,
  EMPLOYER_DOB_MAX_AGE_IN_YEARS,
  getGenderOptions,
  PATHS,
} from "@/lib/constants";
import {
  EmployerSignUp,
  employerSignUpDefaultValues,
  EmployerSignUpInput,
  employerSignUpSchema,
} from "@/lib/schemas";
import { getApiMessage, safeDateFormat, safeDateParse } from "@/lib/utils";
import { onlyPositiveInteger } from "@/lib/utils/validation";

export function EmployerSignUpForm() {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<EmployerSignUpInput, unknown, EmployerSignUp>({
    resolver: zodResolver(employerSignUpSchema),
    mode: "onBlur",
    defaultValues: employerSignUpDefaultValues,
  });

  const today = new Date();

  const onSubmit = async ({
    agreedToTerms: _agreedToTerms,
    ...payload
  }: EmployerSignUp) => {
    const response = await signUpEmployer(payload);

    if (response.success) {
      toast.success(getApiMessage(response));
      router.replace(PATHS.EMPLOYER.SIGN_IN);
    } else {
      toast.error(getApiMessage(response));
    }
  };

  return (
    <>
      <hgroup className="mb-6 flex flex-col gap-2">
        <h1 className="text-heading-lg font-bold text-foreground">
          Create your employer account
        </h1>
        <p className="text-body-sm text-muted-foreground">
          Start hiring on Rolenaro in minutes.
        </p>
      </hgroup>

      <div className="flex flex-col desktop-sm:flex-row gap-2">
        <GoogleSignInButton
          onClick={employerGoogleLogIn}
          disabled={isSubmitting}
        />
        <LinkedinSignInButton
          onClick={employerLinkedInLogIn}
          disabled={isSubmitting}
        />
      </div>

      <div className="flex items-center gap-3 sm:col-span-2 my-2">
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
        <span className="text-body-sm whitespace-nowrap text-muted-foreground">
          or
        </span>
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>

      <form
        className="grid grid-cols-1 gap-5 sm:grid-cols-2"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <Controller
          control={control}
          name="workEmail"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Work Email"
              required
              description="Use your work email to speed up verification"
              containerClassName="sm:col-span-2"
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
                placeholder: "First name",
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
                placeholder: "Last name",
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
              label="Mobile Number"
              containerClassName="sm:col-span-2"
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                type: "tel",
                autoComplete: "tel-national",
                onKeyDown: onlyPositiveInteger,
                placeholder: "Enter your mobile number",
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="unverifiedSchoolName"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="School Name"
              containerClassName="sm:col-span-2"
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                autoComplete: "organization",
                placeholder: "e.g. Campbell Elementary School",
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="gender"
          render={({ field, fieldState }) => {
            const genderOptions = getGenderOptions();
            const selectedOption =
              genderOptions.find((item) => item.value === field.value) ?? null;

            return (
              <SelectWithLabel
                label="Gender"
                comboboxProps={{
                  items: genderOptions,
                  value: selectedOption,
                  onValueChange: (option) => field.onChange(option?.value),
                }}
                placeholder="Select a gender"
                error={fieldState.error?.message}
              />
            );
          }}
        />

        <Controller
          control={control}
          name="dob"
          render={({ field, fieldState }) => (
            <DatePicker
              label="Date of Birth"
              selected={
                safeDateParse(field.value, DateFormat.DATE_IN_Y_M_D) ??
                undefined
              }
              onSelect={(date) =>
                field.onChange(
                  safeDateFormat(date, DateFormat.DATE_IN_Y_M_D, null),
                )
              }
              maxDate={today}
              startMonth={subYears(today, EMPLOYER_DOB_MAX_AGE_IN_YEARS)}
              endMonth={today}
              disabled={isSubmitting}
              error={fieldState.error?.message}
              fieldClassName="w-full"
            />
          )}
        />

        <Controller
          control={control}
          name="linkedinUrl"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="LinkedIn URL"
              containerClassName="sm:col-span-2"
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                value: typeof field.value === "string" ? field.value : "",
                type: "url",
                placeholder: "https://linkedin.com/in/your-profile",
                leadingIcon: <LinkedinIcon size={18} />,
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
            <div className="sm:col-span-2">
              <Checkbox
                {...field}
                label="I agree to Rolenaro's Terms of Service and Privacy Policy for Employers"
                checked={Boolean(value)}
                onChange={(event) => onChange(event.target.checked)}
                disabled={isSubmitting}
                aria-invalid={fieldState.invalid || undefined}
              />
              {fieldState.error != null && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </div>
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
    </>
  );
}
