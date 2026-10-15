"use client";

import { TriangleAlert } from "lucide-react";
import { FormProvider } from "react-hook-form";

import { Avatar, Button, Card, CardHeader } from "@/components/ui";

import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import { ApiJobDetail } from "@/lib/schemas";
import { getFormArrayError, getJobSubtitle } from "@/lib/utils";
import { ApplicationConfirmation } from "./application-confirmation";
import { JobApplicationFormContactDetails } from "./job-application-form-contact-details";
import { JobApplicationOtherDetails } from "./job-application-form-other-details";
import { useJobApplicationForm } from "./use-job-appliation.form";

type JobApplicationFormProps = {
  jobResponsePromise: Promise<ApiResponse<ApiJobDetail>>;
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
  } = useJobApplicationForm(jobResponsePromise);

  if (!success) {
    return <JobApplicationErrorState message={message} />;
  }

  if (submittedApplication) {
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

  const { errors, isSubmitting } = form.formState;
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
  const hasAnyRootErrors =
    educationHasErrors || employmentHasErrors || certificationHasErrors;

  return (
    <FormProvider {...form}>
      <JobApplicationFormHeader job={job} />
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        encType="multipart/form-data"
        className="w-full"
      >
        <div className="flex w-full px-6 justify-between flex-wrap max-w-xl mx-auto gap-2">
          <JobApplicationFormContactDetails
            onLocationChange={onLocationChange}
            setLocation={setLocation}
            location={location}
            isResumeUploading={isResumeUploading}
            handleResumeUpload={handleResumeUpload}
          />

          {!isResumeUploading && <JobApplicationOtherDetails />}

          {hasAnyRootErrors && (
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
                  {educationHasErrors && <li>{educationError}</li>}
                  {employmentHasErrors && <li>{employmentError}</li>}
                  {certificationHasErrors && <li>{certificationError}</li>}
                </ol>
              </div>
            </Card>
          )}

          <div className="text-right grow-1 mx-auto w-full my-5">
            <Button
              type="submit"
              disabled={isResumeUploading}
              loading={isSubmitting}
            >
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
        <Avatar name={job.school?.name || job.title} />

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
