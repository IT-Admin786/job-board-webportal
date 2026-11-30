"use client";

import { FormProvider } from "react-hook-form";

import { Skeleton } from "@/components/ui";
import { TooltipProvider } from "@/components/ui/tooltip";

import { POST_JOB_STEP_COUNT } from "@/lib/constants";
import { PostJobStepEnum } from "@/lib/types";
import { getJobCompensationValues } from "@/lib/utils";
import { JobCompensationStep } from "./job-compensation-step";
import { JobDescriptionStep } from "./job-description-step";
import { JobDetailsStep } from "./job-details-step";
import { JobPublished } from "./job-published";
import { JobReviewStep } from "./job-review-step";
import { JobScreeningQuestionsStep } from "./job-screening-questions-step";
import { PostJobActionBar } from "./post-job-action-bar";
import { PostJobHeader } from "./post-job-header";
import { PostJobProgress } from "./post-job-progress";
import { usePostJobForm } from "./use-post-job-form";

interface PostJobFormProps {
  /** A draft job to fill the wizard with. */
  jobId?: string;
}

export function PostJobForm({ jobId: editJobId }: PostJobFormProps) {
  const {
    step,
    isEditing,
    isJobLoading,
    isSaving,
    isSimulating,
    setIsSimulating,
    profileOption,
    setProfileOption,
    isTitleSameAsProfile,
    setIsTitleSameAsProfile,
    categoryLabel,
    setCategoryLabel,
    school,
    pickedSchool,
    setPickedSchool,
    addedSchools,
    addSchool,
    locationSchool,
    schoolAddress,
    isSchoolLoading,
    detailForm,
    compensationForm,
    descriptionForm,
    screeningForm,
    draftedBenefits,
    setDraftedBenefits,
    draftedScreeningProfileId,
    setDraftedScreeningProfileId,
    jobId,
    goToStep,
    saveDraft,
    publishJob,
    publishedJob,
    publishedAt,
    publishMessage,
    postAnotherJob,
  } = usePostJobForm(editJobId);

  const isLastStep = step === POST_JOB_STEP_COUNT;
  const isProgressDisabled = isSaving || isSimulating;

  if (publishedJob && publishedAt) {
    return (
      <JobPublished
        job={publishedJob}
        publishedAt={publishedAt}
        message={publishMessage}
        companyName={school?.name}
        onPostAnother={postAnotherJob}
      />
    );
  }

  if (isJobLoading) {
    return (
      <>
        <PostJobHeader isEditing isSaving onSaveDraft={saveDraft} />
        <main
          aria-busy="true"
          className="flex flex-1 justify-center px-4 py-6 sm:py-8 md:px-6"
        >
          <Skeleton className="h-96 w-full max-w-3xl rounded-xl" />
        </main>
      </>
    );
  }

  return (
    <TooltipProvider>
      <PostJobHeader
        isEditing={isEditing}
        isSaving={isSaving}
        onSaveDraft={saveDraft}
      />
      <main className="flex flex-1 flex-col gap-6 px-4 py-6 sm:py-8 md:px-6 lg:flex-row lg:items-start lg:justify-center lg:gap-10">
        <PostJobProgress
          step={step}
          disabled={isProgressDisabled}
          orientation="horizontal"
          onStepClick={goToStep}
          className="mx-auto w-full max-w-3xl lg:hidden"
        />
        <PostJobProgress
          step={step}
          disabled={isProgressDisabled}
          orientation="vertical"
          onStepClick={goToStep}
          className="hidden shrink-0 lg:sticky lg:top-8 lg:block"
        />
        <section
          aria-label={`Step ${step} of ${POST_JOB_STEP_COUNT}`}
          className="mx-auto flex h-fit w-full max-w-3xl flex-col gap-6 lg:mx-0 rounded-xl border border-border bg-card p-4 shadow-sm sm:p-6 md:p-8"
        >
          {step === PostJobStepEnum.DETAILS && (
            <FormProvider {...detailForm}>
              <JobDetailsStep
                profileOption={profileOption}
                onProfileChange={setProfileOption}
                isTitleSameAsProfile={isTitleSameAsProfile}
                onTitleSameAsProfileChange={setIsTitleSameAsProfile}
                onCategoryLabelChange={setCategoryLabel}
                school={school ?? null}
                pickedSchool={pickedSchool}
                onPickSchool={setPickedSchool}
                addedSchools={addedSchools}
                onAddSchool={addSchool}
                isSchoolLoading={isSchoolLoading}
              />
            </FormProvider>
          )}
          {step === PostJobStepEnum.COMPENSATION && (
            <FormProvider {...compensationForm}>
              <JobCompensationStep />
            </FormProvider>
          )}
          {step === PostJobStepEnum.DESCRIPTION && (
            <FormProvider {...descriptionForm}>
              <JobDescriptionStep
                templateSource={{
                  details: detailForm.getValues(),
                  compensation: getJobCompensationValues(
                    compensationForm.getValues(),
                  ),
                  categoryLabel: categoryLabel ?? undefined,
                  profileLabel: profileOption?.label,
                  schoolName: locationSchool?.name,
                  schoolAddress,
                }}
                draftedBenefits={draftedBenefits}
                onDraft={setDraftedBenefits}
              />
            </FormProvider>
          )}
          {step === PostJobStepEnum.SCREENING && (
            <FormProvider {...screeningForm}>
              <JobScreeningQuestionsStep
                jobId={jobId}
                jobProfileId={detailForm.getValues("jobProfileId")}
                draftedProfileId={draftedScreeningProfileId}
                onDraftProfile={setDraftedScreeningProfileId}
                onSimulationChange={setIsSimulating}
              />
            </FormProvider>
          )}
          {step === PostJobStepEnum.REVIEW && (
            <JobReviewStep
              detailControl={detailForm.control}
              compensationControl={compensationForm.control}
              descriptionControl={descriptionForm.control}
              screeningControl={screeningForm.control}
              categoryLabel={categoryLabel ?? undefined}
              profileLabel={profileOption?.label}
              schoolAddress={schoolAddress}
              onEditStep={goToStep}
            />
          )}
        </section>
      </main>

      {!isSimulating && (
        <PostJobActionBar
          isFirstStep={step === PostJobStepEnum.DETAILS}
          isLastStep={isLastStep}
          isSaving={isSaving}
          onBack={() => goToStep(step - 1)}
          onContinue={() => (isLastStep ? publishJob() : goToStep(step + 1))}
          onSaveDraft={saveDraft}
        />
      )}
    </TooltipProvider>
  );
}
