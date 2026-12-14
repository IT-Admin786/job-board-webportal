"use client";

import { ArrowLeft, ArrowRight, TriangleAlert } from "lucide-react";
import { FieldErrors, FormProvider, useFormContext } from "react-hook-form";

import { useStepper } from "@/components/context";
import { Avatar, Button, Card, CardHeader } from "@/components/ui";

import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import {
  ApiApplicantScreeningQuestion,
  ApiJob,
  ApiJobDetail,
  JobApplicationInput,
} from "@/lib/schemas";
import {
  JobApplicationStepEnum,
  SavedJobApplication,
} from "@/lib/types/job-application";
import { getFormArrayError, getJobSubtitle } from "@/lib/utils";
import { ApplicationConfirmation } from "./application-confirmation";
import { ApplicationEmailVerification } from "./application-email-verification";
import { JobApplicationFormContactDetails } from "./job-application-form-contact-details";
import { JobApplicationOtherDetails } from "./job-application-form-other-details";
import { JobApplicationScreeningQuestions } from "./job-application-form-screening-questions";
import { useJobApplicationForm } from "./use-job-appliation.form";

type JobApplicationFormProps = {
  jobResponsePromise: Promise<ApiResponse<ApiJobDetail>>;
  screeningQuestionsPromise: Promise<
    ApiResponse<ApiApplicantScreeningQuestion[]>
  >;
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
}: JobApplicationFormProps) {
  const {
    handleResumeUpload,
    onSubmit,
    form,
    isResumeUploading,
    message,
    success,
    job,
    onLocationChange,
    setLocation,
    location,
    submittedApplication,
    similarJobs,
    screeningQuestions,
    verificationEmail,
    skipEmailVerification,
  } = useJobApplicationForm(jobResponsePromise, screeningQuestionsPromise);
  const { step, setStep } = useStepper();

  if (!success) {
    return <JobApplicationErrorState message={message} />;
  }

  if (submittedApplication !== null) {
    return (
      <JobApplicationSubmittedState
        job={job}
        submittedApplication={submittedApplication}
        verificationEmail={verificationEmail}
        similarJobs={similarJobs}
        onSkipEmailVerification={skipEmailVerification}
      />
    );
  }

  const hasScreeningStep = screeningQuestions.length > 0;
  const isScreeningStep =
    hasScreeningStep && step === JobApplicationStepEnum.SCREENING;

  const goToStep = (nextStep: JobApplicationStepEnum) => {
    setStep(nextStep);
    window.scrollTo({ top: 0 });
  };

  // Only the details fields are checked here; the answers are checked on submit.
  const handleContinue = async () => {
    const detailFields = (
      Object.keys(form.getValues()) as (keyof JobApplicationInput)[]
    ).filter((field) => field !== "screeningAnswers");
    const areDetailsValid = await form.trigger(detailFields, {
      shouldFocus: true,
    });

    if (areDetailsValid) {
      goToStep(JobApplicationStepEnum.SCREENING);
    }
  };

  // A details error found on submit sends the applicant back to fix it.
  const handleInvalid = (fieldErrors: FieldErrors<JobApplicationInput>) => {
    const hasDetailErrors = Object.keys(fieldErrors).some(
      (field) => field !== "screeningAnswers",
    );

    if (isScreeningStep && hasDetailErrors) {
      goToStep(JobApplicationStepEnum.DETAILS);
    }
  };

  const { isSubmitting } = form.formState;

  return (
    <FormProvider {...form}>
      <JobApplicationFormHeader job={job} />
      <form
        onSubmit={form.handleSubmit(onSubmit, handleInvalid)}
        encType="multipart/form-data"
        className="w-full"
      >
        <div className="flex w-full px-6 justify-between flex-wrap max-w-xl mx-auto gap-2">
          {isScreeningStep ? (
            <JobApplicationScreeningQuestions questions={screeningQuestions} />
          ) : (
            <>
              <JobApplicationFormContactDetails
                onLocationChange={onLocationChange}
                setLocation={setLocation}
                location={location}
                isResumeUploading={isResumeUploading}
                handleResumeUpload={handleResumeUpload}
              />

              {!isResumeUploading && <JobApplicationOtherDetails />}
            </>
          )}

          <JobApplicationRootErrors isScreeningStep={isScreeningStep} />

          <div className="flex justify-end gap-2 grow-1 mx-auto w-full my-5">
            {isScreeningStep && (
              <Button
                type="button"
                variant="secondary"
                className="mr-auto"
                disabled={isSubmitting}
                leadingIcon={<ArrowLeft className="size-4" />}
                onClick={() => goToStep(JobApplicationStepEnum.DETAILS)}
              >
                Back
              </Button>
            )}

            {/* Distinct keys so React doesn't reuse the Continue <button> as the
                submit one mid-click, which would submit the form on Continue. */}
            {hasScreeningStep && !isScreeningStep ? (
              <Button
                key="continue"
                type="button"
                disabled={isResumeUploading}
                trailingIcon={<ArrowRight className="size-4" />}
                onClick={handleContinue}
              >
                Continue
              </Button>
            ) : (
              <Button
                key="submit"
                type="submit"
                disabled={isResumeUploading}
                loading={isSubmitting}
              >
                Submit Application
              </Button>
            )}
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
        <Avatar name={job.school?.name ?? job.title} />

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
  similarJobs: ApiJob[];
  onSkipEmailVerification: () => void;
}

function JobApplicationSubmittedState({
  job,
  submittedApplication,
  verificationEmail,
  similarJobs,
  onSkipEmailVerification,
}: JobApplicationSubmittedStateProps) {
  if (verificationEmail !== null) {
    return (
      <ApplicationEmailVerification
        email={verificationEmail}
        applicationId={submittedApplication.jobApplicationId}
        jobTitle={job.title}
        company={job.school?.name}
        onSkip={onSkipEmailVerification}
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

interface JobApplicationRootErrorsProps {
  isScreeningStep: boolean;
}

function JobApplicationRootErrors({
  isScreeningStep,
}: JobApplicationRootErrorsProps) {
  const {
    formState: { errors },
  } = useFormContext<JobApplicationInput>();
  const { hasErrors: educationHasErrors, errorMessage: educationError } =
    getFormArrayError({ error: errors.educations, fallback: "Education" });
  const { hasErrors: employmentHasErrors, errorMessage: employmentError } =
    getFormArrayError({
      error: errors.employmentHistories,
      fallback: "Experience",
    });
  const {
    hasErrors: certificationHasErrors,
    errorMessage: certificationError,
  } = getFormArrayError({
    error: errors.certifications,
    fallback: "Certification",
  });
  const screeningHasErrors =
    isScreeningStep && errors.screeningAnswers !== undefined;
  const detailsHaveErrors =
    !isScreeningStep &&
    (educationHasErrors || employmentHasErrors || certificationHasErrors);

  if (!detailsHaveErrors && !screeningHasErrors) {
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
          {detailsHaveErrors && educationHasErrors && <li>{educationError}</li>}
          {detailsHaveErrors && employmentHasErrors && (
            <li>{employmentError}</li>
          )}
          {detailsHaveErrors && certificationHasErrors && (
            <li>{certificationError}</li>
          )}
          {screeningHasErrors && (
            <li>Answer the required screening questions</li>
          )}
        </ol>
      </div>
    </Card>
  );
}
