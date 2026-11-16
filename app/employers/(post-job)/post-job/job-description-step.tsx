"use client";

import { ChevronDown, Sparkles } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { HtmlEditorWithLabel } from "@/components/common";
import { Button, Skeleton } from "@/components/ui";

import { JOB_BENEFITS_FRAMES } from "@/lib/constants";
import { JobDescription } from "@/lib/schemas";
import { JobTemplateOption, JobTemplateSource } from "@/lib/types";
import {
  cn,
  composeJobDescription,
  getJobTemplatePlaceholderValues,
  pickRandom,
  stripHtml,
} from "@/lib/utils";
import { useJobProfileTemplates } from "@/hooks";
import { JobDescriptionTemplatePicker } from "./job-description-template-picker";
import { PostJobStepHeader } from "./post-job-step-header";

interface JobDescriptionStepProps {
  /** The job's other steps, used to fill the drafted description. */
  templateSource: JobTemplateSource;
}

export function JobDescriptionStep({
  templateSource,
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
 * line. A description that already has text is left alone.
 */
function JobDescriptionEditor({
  templateSource,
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

  const composeDraft = useCallback(
    (template?: JobTemplateOption) =>
      composeJobDescription({
        template,
        benefits: templateSource.compensation.benefits,
        frame,
        values: getJobTemplatePlaceholderValues(templateSource),
      }),
    [templateSource, frame],
  );

  const applyDraft = (template: JobTemplateOption) => {
    setSelectedTemplateId(template.value);
    setValue("description", composeDraft(template), {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  useEffect(() => {
    if (stripHtml(getValues("description"))) return;

    setValue("description", composeDraft(profileTemplates[0]), {
      shouldDirty: true,
    });
  }, [profileTemplates, composeDraft, getValues, setValue]);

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
            hasTemplates && (
              <Button
                variant="tertiary"
                size="sm"
                aria-expanded={isPickerOpen}
                leadingIcon={<Sparkles className="size-4" aria-hidden="true" />}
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
            )
          }
          addon={
            isPickerOpen && (
              <JobDescriptionTemplatePicker
                templates={profileTemplates}
                selectedId={selectedTemplateId}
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
