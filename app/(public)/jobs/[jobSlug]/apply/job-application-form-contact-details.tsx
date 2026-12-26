import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { Form, User } from "lucide-react";
import { useState } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";

import {
  ConfirmModal,
  FileUpload,
  InputWithLabel,
  LocationSearchSelect,
  SelectWithLabel,
} from "@/components/common";
import {
  Card,
  CardHeader,
  Field,
  FieldError,
  FieldLabel,
  RadioGroup,
} from "@/components/ui";

import {
  DOCUMENT_ACCEPT,
  DOCUMENT_DESCRIPTION,
  getGenderOptions,
  PREFERRED_CONTACT_METHODS,
} from "@/lib/constants";
import { RESUME_SCAN_KEPT_FIELDS } from "@/lib/constants/job-applications";
import { JobApplication, JobApplicationInput } from "@/lib/schemas";
import { LocationSelectOption } from "@/lib/types";
import {
  OnLocationChangeFunction,
  PreferredContactMethodEnum,
} from "@/lib/types/job-application";
import { isNonEmptyString } from "@/lib/utils";
import { onlyPositiveInteger } from "@/lib/utils/validation";
import { useAuth } from "@/hooks";

export interface JobApplicationFormContactDetailsProps {
  setLocation: (value: LocationSelectOption | null) => void;
  location: LocationSelectOption | null;
  onLocationChange: OnLocationChangeFunction;
  isResumeUploading: boolean;
  /** The details came from the candidate's profile, so a resume scan would replace them. */
  isAutofilled: boolean;
  handleResumeUpload: (file: File | null) => Promise<void>;
}

export function JobApplicationFormContactDetails({
  onLocationChange,
  setLocation,
  location,
  isResumeUploading,
  isAutofilled,
  handleResumeUpload,
}: JobApplicationFormContactDetailsProps) {
  const {
    control,
    trigger,
    formState: { isSubmitting, dirtyFields },
  } = useFormContext<JobApplicationInput, unknown, JobApplication>();
  const [pendingResume, setPendingResume] = useState<File | null>(null);
  const isAuthenticated = useAuth({ key: "isAuthenticated" });
  const resume = useWatch({ control, name: "resume" });
  const hasScannableDetails =
    isAutofilled ||
    Object.keys(dirtyFields).some(
      (field) => !RESUME_SCAN_KEPT_FIELDS.includes(field),
    );

  const onScanConfirm = () => {
    setPendingResume(null);
    handleResumeUpload(pendingResume);
  };

  const onResumeUpload = (
    onChange: (file: File | null) => void,
    file: File | null,
  ) => {
    onChange(file);

    if ((file !== null && hasScannableDetails) || Boolean(resume)) {
      setPendingResume(file);
    } else {
      handleResumeUpload(file);
    }
  };

  return (
    <Card className="space-y-8 w-full">
      <div className="mb-4">
        <CardHeader className="flex items-center gap-2">
          <Form size={20} /> Apply with resume
        </CardHeader>
        <h3 className="text-muted-foreground">
          Upload {isAuthenticated() && "or select"} your resume to auto fill.
        </h3>
      </div>

      <div className="flex flex-col gap-4 w-full">
        <Controller
          control={control}
          name="resume"
          render={({ field, fieldState }) => (
            <FileUpload
              label="Resume"
              required
              file={field.value}
              disabled={isResumeUploading}
              error={fieldState.error?.message}
              description={DOCUMENT_DESCRIPTION}
              accept={DOCUMENT_ACCEPT}
              onFileChange={(file) => onResumeUpload(field.onChange, file)}
            />
          )}
        />
      </div>

      <ConfirmModal
        isOpen={Boolean(pendingResume)}
        onClose={() => setPendingResume(null)}
        title="Scan new resume?"
        description="Scanning this resume will replace the details you have already entered."
        confirmLabel="Scan Resume"
        cancelLabel="Keep My Details"
        onConfirm={onScanConfirm}
      />

      {isResumeUploading ? (
        <div className="flex flex-col font-semibold animate-pulse items-center w-full justify-center">
          <DotLottieReact
            src="/lottie/scan.lottie"
            loop
            autoplay
            className="w-50"
          />
          Uploading and scanning resume
        </div>
      ) : (
        <>
          <div className="mb-4">
            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="col-span-2">
                <CardHeader className="flex items-center gap-2">
                  <User size={20} />
                  Contact Information
                </CardHeader>
                <h3 className="text-muted-foreground">
                  Confirm your contact details for this application.
                </h3>
              </div>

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
                      type: "text",
                      placeholder: "Enter your first name",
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
                      type: "text",
                      placeholder: "Enter your last name",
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
                    description="We'll send application updates to this email"
                    containerClassName="col-span-2"
                    error={fieldState.error?.message}
                    inputProps={{
                      ...field,
                      type: "email",
                      placeholder: "Enter your email address",
                      disabled: isSubmitting,
                      invalid: fieldState.invalid,
                    }}
                  />
                )}
              />

              <Controller
                control={control}
                name="primaryMobile"
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Phone Number"
                    required
                    description="We'll send application updates to this number"
                    containerClassName="col-span-2"
                    error={fieldState.error?.message}
                    inputProps={{
                      ...field,
                      type: "tel",
                      onKeyDown: onlyPositiveInteger,
                      placeholder: "Enter your phone number",
                      disabled: isSubmitting,
                      invalid: fieldState.invalid,
                    }}
                  />
                )}
              />

              <Controller
                control={control}
                name="linkedinUrl"
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="LinkedIn URL"
                    error={fieldState.error?.message}
                    inputProps={{
                      ...field,
                      value: field.value != null ? String(field.value) : "",
                      placeholder: "https://",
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
                  const selectedOption =
                    getGenderOptions().find(
                      (item) => item.value === field.value,
                    ) ?? null;
                  return (
                    <SelectWithLabel
                      label="Gender"
                      comboboxProps={{
                        items: getGenderOptions(),
                        value: selectedOption,
                        onValueChange: (option) => {
                          field.onChange(option?.value);
                        },
                      }}
                      placeholder="Select a gender"
                      error={fieldState.error?.message}
                    />
                  );
                }}
              />

              <Controller
                control={control}
                name="address"
                render={({ field: { onChange }, fieldState }) => (
                  <Field className="col-span-2">
                    <FieldLabel>Location</FieldLabel>
                    <LocationSearchSelect
                      value={location}
                      onValueChange={setLocation}
                      onLocationChange={(selectedLocation) =>
                        onLocationChange(onChange, selectedLocation)
                      }
                    />
                    {isNonEmptyString(fieldState.error?.message) && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              />

              <RadioGroup
                name="preferredContact"
                legend="Preferred Contact Method"
                orientation="horizontal"
                options={PREFERRED_CONTACT_METHODS}
                defaultValue={PreferredContactMethodEnum.BOTH}
                className="col-span-2"
              />

              <Controller
                control={control}
                name="coverLetter"
                render={({ field, fieldState }) => (
                  <FileUpload
                    label="Cover Letter"
                    file={field.value ?? undefined}
                    containerClassName="col-span-2"
                    error={fieldState.error?.message}
                    description={DOCUMENT_DESCRIPTION}
                    accept={DOCUMENT_ACCEPT}
                    onFileChange={(file) => {
                      field.onChange(file);
                      trigger("coverLetter");
                    }}
                  />
                )}
              />
            </div>
          </div>
        </>
      )}
    </Card>
  );
}
