"use client";

import { ChevronDown, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { HtmlEditorWithLabel } from "@/components/common";
import { Button } from "@/components/ui";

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

/**
 * Drafts the description from the profile's first template, followed by the
 * benefits picked on the compensation step between a random intro and closing
 * line. A description that already has text is left alone.
 */
export function JobDescriptionStep({
  templateSource,
}: JobDescriptionStepProps) {
  const { control, getValues, setValue } = useFormContext<JobDescription>();
  const { profileTemplates, isLoading: isDrafting } = useJobProfileTemplates(
    templateSource.details.jobProfileId,
  );
  const [frame] = useState(() => pickRandom(JOB_BENEFITS_FRAMES));
  const hasDraftedRef = useRef(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>();
  const [hasSelectedInitialTemplate, setHasSelectedInitialTemplate] =
    useState(false);
  const hasTemplates = isDrafting || profileTemplates.length > 0;

  if (!isDrafting && !hasSelectedInitialTemplate) {
    setHasSelectedInitialTemplate(true);

    if (!stripHtml(getValues("description"))) {
      setSelectedTemplateId(profileTemplates[0]?.value);
    }
  }

  const composeDraft = (template?: JobTemplateOption) =>
    composeJobDescription({
      template,
      benefits: templateSource.compensation.benefits,
      frame,
      values: getJobTemplatePlaceholderValues(templateSource),
    });

  const applyDraft = (template: JobTemplateOption) => {
    setSelectedTemplateId(template.value);
    setValue("description", composeDraft(template), {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  useEffect(() => {
    if (isDrafting || hasDraftedRef.current) return;

    hasDraftedRef.current = true;

    if (stripHtml(getValues("description"))) return;

    setValue("description", composeDraft(profileTemplates[0]), {
      shouldDirty: true,
    });
  });

  return (
    <>
      <PostJobStepHeader
        title="Job Description"
        description="Our AI filled in a template tailored to this role, your school and the benefits you offer. Review it, make it your own, or switch to another template."
      />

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
                  disabled={isDrafting}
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
                  {isDrafting
                    ? "Loading AI templates..."
                    : "Switch AI template"}
                </Button>
              )
            }
            addon={
              isPickerOpen &&
              !isDrafting && (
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
              placeholder: isDrafting
                ? "AI is preparing your job description template..."
                : "Tell educators about the role, your school and what makes it a great place to teach...",
            }}
          />
        )}
      />
    </>
  );
}
