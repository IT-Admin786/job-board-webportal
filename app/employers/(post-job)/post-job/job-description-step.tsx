"use client";

import { ChevronDown, RefreshCw, Sparkles } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { HtmlEditorWithLabel } from "@/components/common";
import { Button, Skeleton } from "@/components/ui";

import { JOB_BENEFITS_FRAMES } from "@/lib/constants";
import { JobDescription } from "@/lib/schemas";
import {
  JobDescriptionDraft,
  JobTemplateOption,
  JobTemplateSource,
} from "@/lib/types";
import {
  cn,
  composeJobDescription,
  getJobTemplatePlaceholderValues,
  haveSameBenefits,
  pickRandom,
  stripHtml,
} from "@/lib/utils";
import { useJobProfileTemplates } from "@/hooks";
import { JobTemplatePicker } from "./job-template-picker";
import { PostJobStepHeader } from "./post-job-step-header";

interface JobDescriptionStepProps {
  /** The job's other steps, used to fill the drafted description. */
  templateSource: JobTemplateSource;
  /** What the current draft was written with; null when not drafted. */
  draft: JobDescriptionDraft | null;
  onDraft: (draft: JobDescriptionDraft) => void;
}

export function JobDescriptionStep({
  templateSource,
  draft,
  onDraft,
}: JobDescriptionStepProps) {
  const { profileTemplates, isLoading } = useJobProfileTemplates(
    templateSource.details.jobProfileId,
  );

  return (
    <>
      <PostJobStepHeader
        title="Job Description"
        description="Our AI filled in a template tailored to this role, your school and the benefits you offer. Review it, make it your own, or switch to another template."
      />

      {isLoading ? (
        <JobDescriptionSkeleton />
      ) : (
        <JobDescriptionEditor
          templateSource={templateSource}
          draft={draft}
          onDraft={onDraft}
          profileTemplates={profileTemplates}
        />
      )}
    </>
  );
}

function JobDescriptionSkeleton() {
  return (
    <div className="flex flex-col gap-2" aria-busy="true">
      <span className="sr-only">AI is preparing your job description...</span>
      <div className="flex items-center justify-between gap-2">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-8 w-40" />
      </div>
      <Skeleton className="h-80 w-full rounded-lg" />
    </div>
  );
}

interface JobDescriptionEditorProps extends JobDescriptionStepProps {
  profileTemplates: JobTemplateOption[];
}

/**
 * Drafts the description from the profile's first template, followed by the
 * benefits picked on the compensation step between a random intro and closing
 * line. A description that already has text is left alone. When the job
 * profile or benefits change after drafting, offers to redraft with the new
 * ones.
 */
function JobDescriptionEditor({
  templateSource,
  draft,
  onDraft,
  profileTemplates,
}: JobDescriptionEditorProps) {
  const { control, getValues, setValue } = useFormContext<JobDescription>();
  const [frame] = useState(() => pickRandom(JOB_BENEFITS_FRAMES));
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = useState(() =>
    stripHtml(getValues("description"))
      ? undefined
      : profileTemplates[0]?.value,
  );
  const hasTemplates = profileTemplates.length > 0;
  const { benefits } = templateSource.compensation;
  const { jobProfileId } = templateSource.details;
  const haveBenefitsChanged =
    draft !== null && !haveSameBenefits(draft.benefits, benefits);
  const hasProfileChanged =
    draft !== null && draft.jobProfileId !== jobProfileId;
  const redraftLabel = getRedraftLabel(hasProfileChanged, haveBenefitsChanged);

  const composeDraft = useCallback(
    (template?: JobTemplateOption) =>
      composeJobDescription({
        template,
        benefits,
        frame,
        values: getJobTemplatePlaceholderValues(templateSource),
      }),
    [templateSource, benefits, frame],
  );

  const applyDraft = (template?: JobTemplateOption) => {
    setSelectedTemplateId(template?.value);
    setValue("description", composeDraft(template), {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
    onDraft({ benefits, jobProfileId });
  };

  const redraft = () =>
    applyDraft(
      profileTemplates.find(
        (template) => template.value === selectedTemplateId,
      ) ?? profileTemplates[0],
    );

  useEffect(() => {
    if (stripHtml(getValues("description"))) return;

    setValue("description", composeDraft(profileTemplates[0]), {
      shouldDirty: true,
    });

    if (draft === null || haveBenefitsChanged || hasProfileChanged) {
      onDraft({ benefits, jobProfileId });
    }
  }, [
    profileTemplates,
    composeDraft,
    benefits,
    jobProfileId,
    draft,
    haveBenefitsChanged,
    hasProfileChanged,
    onDraft,
    getValues,
    setValue,
  ]);

  return (
    <Controller
      name="description"
      control={control}
      render={({ field, fieldState }) => (
        <HtmlEditorWithLabel
          label="Job Description"
          required
          error={fieldState.error?.message}
          actions={
            (redraftLabel || hasTemplates) && (
              <div className="flex flex-wrap items-center gap-2">
                {redraftLabel && hasTemplates && (
                  <Button
                    variant="tertiary"
                    size="sm"
                    leadingIcon={
                      <RefreshCw className="size-4" aria-hidden="true" />
                    }
                    onClick={redraft}
                  >
                    {redraftLabel}
                  </Button>
                )}
                {hasTemplates && (
                  <Button
                    variant="tertiary"
                    size="sm"
                    aria-expanded={isPickerOpen}
                    leadingIcon={
                      <Sparkles className="size-4" aria-hidden="true" />
                    }
                    trailingIcon={
                      <ChevronDown
                        className={cn(
                          "size-4 transition-transform motion-reduce:transition-none",
                          isPickerOpen && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    }
                    onClick={() => setIsPickerOpen((isOpen) => !isOpen)}
                  >
                    Switch AI template
                  </Button>
                )}
              </div>
            )
          }
          addon={
            isPickerOpen && (
              <JobTemplatePicker
                templates={profileTemplates}
                selectedId={selectedTemplateId}
                description="Picking a template replaces your current text."
                onSelect={applyDraft}
              />
            )
          }
          editorProps={{
            ref: field.ref,
            value: field.value,
            onChange: field.onChange,
            onBlur: field.onBlur,
            placeholder:
              "Tell educators about the role, your school and what makes it a great place to teach...",
          }}
        />
      )}
    />
  );
}

function getRedraftLabel(
  hasProfileChanged: boolean,
  haveBenefitsChanged: boolean,
) {
  if (hasProfileChanged && haveBenefitsChanged) {
    return "Regenerate with new job profile and benefits";
  }

  if (hasProfileChanged) return "Regenerate with new job profile";

  if (haveBenefitsChanged) return "Regenerate with new benefits";

  return null;
}
