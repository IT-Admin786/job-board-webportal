"use client";

import { ArrowLeft, ArrowRight, TriangleAlert } from "lucide-react";
import { ReactNode } from "react";
import { FormProvider, useFormContext, UseFormReturn } from "react-hook-form";

import { StepperSteps } from "@/components/common";
import { useStepper } from "@/components/context";
import { Avatar, Button, Card, CardHeader } from "@/components/ui";

import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import {
  ApiApplicantScreeningQuestion,
  ApiJob,
  ApiJobDetail,
  JobApplication,
  JobApplicationInput,
  JobApplicationScreeningAnswers,
  JobApplicationScreeningAnswersInput,
} from "@/lib/schemas";
import { JobApplicationStatusEnum } from "@/lib/types";
import {
  JobApplicationStepEnum,
  SavedJobApplication,
  VerificationOtpStatusEnum,
} from "@/lib/types/job-application";
import { getFormArrayError, getJobSubtitle, hasText } from "@/lib/utils";
import { ApplicationAlreadyApplied } from "./application-already-applied";
import { ApplicationConfirmation } from "./application-confirmation";
import { ApplicationEmailVerification } from "./application-email-verification";
import { ApplicationEmailVerificationSkeleton } from "./application-email-verification-skeleton";
import {
  JobApplicationFormContactDetails,
  JobApplicationFormContactDetailsProps,
} from "./job-application-form-contact-details";
import { JobApplicationOtherDetails } from "./job-application-form-other-details";
import { JobApplicationScreeningQuestions } from "./job-application-form-screening-questions";
import { useJobApplicationForm } from "./use-job-appliation.form";

type JobApplicationFormProps = {
  jobResponsePromise: Promise<ApiResponse<ApiJobDetail>>;
  screeningQuestionsPromise: Promise<
    ApiResponse<ApiApplicantScreeningQuestion[]>
  >;
  autofillPromise: Promise<ApiResponse<Partial<JobApplicationInput>>> | null;
};

interface JobApplicationErrorStateProps {
  message?: ApiResponse["message"];
}

function JobApplicationErrorState({ message }: JobApplicationErrorStateProps) {
  return (
    <Card role="alert">
      <CardHeader className="text-heading-sm font-semibold text-danger flex gap-2 items-center">
        <TriangleAlert aria-hidden />{" "}
        {[message ?? DEFAULT_API_ERROR_MESSAGE].flat().join(", ")}
      </CardHeader>
    </Card>
  );
}

export function JobApplicationForm({
  jobResponsePromise,
  screeningQuestionsPromise,
  autofillPromise,
}: JobApplicationFormProps) {
  const {
    handleResumeUpload,
    saveDetails,
    submitScreeningAnswers,
    goToStep,
    detailsForm,
    screeningForm,
    hasScreeningStep,
    applicationSteps,
    isResumeUploading,
    message,
    jobResponseSuccess,
    job,
    onLocationChange,
    setLocation,
    location,
    submittedApplication,
    similarJobs,
    screeningQuestions,
    verificationEmail,
    verificationOtpStatus,
    sendVerificationOtp,
    submitVerifiedApplication,
    isAutofilled,
  } = useJobApplicationForm(
    jobResponsePromise,
    screeningQuestionsPromise,
    autofillPromise,
  );

  if (!jobResponseSuccess) {
    return <JobApplicationErrorState message={message} />;
  }

  if (submittedApplication === null && job.isApplied === true) {
    return (
      <ApplicationAlreadyApplied
        jobTitle={job.title}
        company={job.school?.name}
      />
    );
  }

  const stepNodes: Record<JobApplicationStepEnum, ReactNode> = {
    [JobApplicationStepEnum.DETAILS]: (
      <JobApplicationDetailsStep
        form={detailsForm}
        onSave={saveDetails}
        hasScreeningStep={hasScreeningStep}
        onLocationChange={onLocationChange}
        setLocation={setLocation}
        location={location}
        isResumeUploading={isResumeUploading}
        isAutofilled={isAutofilled}
        handleResumeUpload={handleResumeUpload}
      />
    ),
    [JobApplicationStepEnum.SCREENING]: (
      <JobApplicationScreeningStep
        form={screeningForm}
        questions={screeningQuestions}
        onSubmit={submitScreeningAnswers}
        onBack={() => goToStep(JobApplicationStepEnum.DETAILS)}
      />
    ),
    [JobApplicationStepEnum.SUBMITTED]: submittedApplication !== null && (
      <JobApplicationSubmittedState
        job={job}
        submittedApplication={submittedApplication}
        verificationEmail={verificationEmail}
        verificationOtpStatus={verificationOtpStatus}
        onSendVerificationOtp={sendVerificationOtp}
        onSubmitVerified={submitVerifiedApplication}
        similarJobs={similarJobs}
      />
    ),
  };

  return (
    <>
      <JobApplicationFormHeader job={job} />
      <JobApplicationStepCount stepCount={applicationSteps.length} />
      <StepperSteps
        steps={applicationSteps.map(
          (applicationStep) => stepNodes[applicationStep],
        )}
        stepLength={applicationSteps.length}
      />
    </>
  );
}

interface JobApplicationStepCountProps {
  stepCount: number;
}

function JobApplicationStepCount({ stepCount }: JobApplicationStepCountProps) {
  const { step } = useStepper();

  return (
    <p className="w-full max-w-xl px-6 text-body-sm font-medium text-primary">
      Step {step} of {stepCount}
    </p>
  );
}

interface JobApplicationDetailsStepProps extends JobApplicationFormContactDetailsProps {
  form: UseFormReturn<JobApplicationInput, unknown, JobApplication>;
  onSave: (data: JobApplication) => Promise<void>;
  hasScreeningStep: boolean;
}

function JobApplicationDetailsStep({
  form,
  onSave,
  hasScreeningStep,
  isResumeUploading,
  ...contactDetailsProps
}: JobApplicationDetailsStepProps) {
  const { isSubmitting } = form.formState;

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSave)}
        encType="multipart/form-data"
        className="w-full"
      >
        <div className="flex w-full px-6 justify-between flex-wrap max-w-xl mx-auto gap-2">
          <JobApplicationFormContactDetails
            {...contactDetailsProps}
            isResumeUploading={isResumeUploading}
          />

          {!isResumeUploading && <JobApplicationOtherDetails />}

          <JobApplicationDetailsErrors />

          <div className="flex justify-end gap-2 grow-1 mx-auto w-full my-5">
            <Button
              type="submit"
              disabled={isResumeUploading}
              loading={isSubmitting}
              trailingIcon={
                hasScreeningStep ? <ArrowRight className="size-4" /> : undefined
              }
            >
              {hasScreeningStep ? "Continue" : "Submit Application"}
            </Button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}

interface JobApplicationScreeningStepProps {
  form: UseFormReturn<
    JobApplicationScreeningAnswersInput,
    unknown,
    JobApplicationScreeningAnswers
  >;
  questions: ApiApplicantScreeningQuestion[];
  onSubmit: (data: JobApplicationScreeningAnswers) => Promise<void>;
  onBack: () => void;
}

function JobApplicationScreeningStep({
  form,
  questions,
  onSubmit,
  onBack,
}: JobApplicationScreeningStepProps) {
  const { isSubmitting } = form.formState;

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
        <div className="flex w-full px-6 justify-between flex-wrap max-w-xl mx-auto gap-2">
          <JobApplicationScreeningQuestions questions={questions} />

          <JobApplicationScreeningErrors />

          <div className="flex justify-end gap-2 grow-1 mx-auto w-full my-5">
            <Button
              type="button"
              variant="secondary"
              className="mr-auto"
              disabled={isSubmitting}
              leadingIcon={<ArrowLeft className="size-4" />}
              onClick={onBack}
            >
              Back
            </Button>

            <Button type="submit" loading={isSubmitting}>
              Submit Application
            </Button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}

type JobApplicationHeaderProps = {
  job: ApiJobDetail;
};

function JobApplicationFormHeader({ job }: JobApplicationHeaderProps) {
  return (
    <Card
      as="header"
      edge="flush"
      padded="none"
      className="border-b md:py-3 flex-row justify-between"
      layout="container"
    >
      <div className="flex items-center gap-5">
        <Avatar
          name={hasText(job.school?.name) ? job.school.name : job.title}
        />

        <div>
          <CardHeader className="text-body-lg">{job.title}</CardHeader>
          <h3 className="text-muted-foreground text-caption">
            {getJobSubtitle(job)}
          </h3>
        </div>
      </div>
    </Card>
  );
}

interface JobApplicationSubmittedStateProps {
  job: ApiJobDetail;
  submittedApplication: SavedJobApplication;
  verificationEmail: string | null;
  verificationOtpStatus: VerificationOtpStatusEnum;
  onSendVerificationOtp: (email: string) => Promise<void>;
  onSubmitVerified: (jobApplicationId: string) => Promise<ApiResponse>;
  similarJobs: ApiJob[];
}

function JobApplicationSubmittedState({
  job,
  submittedApplication,
  verificationEmail,
  verificationOtpStatus,
  onSendVerificationOtp,
  onSubmitVerified,
  similarJobs,
}: JobApplicationSubmittedStateProps) {
  // Guests always have an email to verify, so they never reach the
  // confirmation without verifying.
  if (verificationEmail !== null) {
    if (verificationOtpStatus === VerificationOtpStatusEnum.SENDING) {
      return <ApplicationEmailVerificationSkeleton />;
    }

    return (
      <ApplicationEmailVerification
        email={verificationEmail}
        applicationId={submittedApplication.jobApplicationId}
        jobTitle={job.title}
        company={job.school?.name}
        isCodeSent={verificationOtpStatus === VerificationOtpStatusEnum.SENT}
        onSubmitApplication={() =>
          onSubmitVerified(submittedApplication.jobApplicationId)
        }
        onSendCode={() => onSendVerificationOtp(verificationEmail)}
        isSubmitPending={
          submittedApplication.status === JobApplicationStatusEnum.DRAFT
        }
      />
    );
  }

  return (
    <ApplicationConfirmation
      applicationId={submittedApplication.jobApplicationId}
      appliedAt={submittedApplication.appliedAt}
      jobTitle={job.title}
      company={job.school?.name}
      similarJobs={similarJobs}
    />
  );
}

function JobApplicationDetailsErrors() {
  const {
    formState: { errors },
  } = useFormContext<JobApplicationInput>();
  const educationError = getFormArrayError({
    error: errors.educations,
    fallback: "Education",
  });
  const employmentError = getFormArrayError({
    error: errors.employmentHistories,
    fallback: "Experience",
  });
  const certificationError = getFormArrayError({
    error: errors.certifications,
    fallback: "Certification",
  });

  return (
    <JobApplicationErrorSummary
      messages={[educationError, employmentError, certificationError]
        .filter(({ hasErrors }) => hasErrors)
        .map(({ errorMessage }) => errorMessage)}
    />
  );
}

function JobApplicationScreeningErrors() {
  const {
    formState: { errors },
  } = useFormContext<JobApplicationScreeningAnswersInput>();

  return (
    <JobApplicationErrorSummary
      messages={
        errors.screeningAnswers === undefined
          ? []
          : ["Answer the required screening questions"]
      }
    />
  );
}

interface JobApplicationErrorSummaryProps {
  messages: string[];
}

function JobApplicationErrorSummary({
  messages,
}: JobApplicationErrorSummaryProps) {
  if (messages.length === 0) {
    return null;
  }

  return (
    <Card
      edge="rounded-flush-lg"
      padded="sm"
      tone="destructive-subtle"
      className="w-full flex gap-2"
    >
      <TriangleAlert size={20} className="text-destructive" />
      <div>
        <CardHeader className="text-body-lg text-inherit flex items-center gap-2">
          These items need your attention before you can continue
        </CardHeader>

        <ol className="list-disc text-body-sm pl-4">
          {messages.map((errorMessage) => (
            <li key={errorMessage}>{errorMessage}</li>
          ))}
        </ol>
      </div>
    </Card>
  );
}
