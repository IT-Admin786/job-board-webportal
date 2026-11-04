"use client";

import { Controller, useFormContext } from "react-hook-form";

import { HtmlEditorWithLabel, InputWithLabel } from "@/components/common";

import { JobDescription } from "@/lib/schemas";
import { JobTemplateSource } from "@/lib/types";
import {
  fillJobTemplate,
  getJobTemplatePlaceholderValues,
  stripHtml,
} from "@/lib/utils";
import { onlyPositiveInteger } from "@/lib/utils/validation";
import { useJobTemplates } from "@/hooks";
import { JobTemplateSelect } from "./job-template-select";
import { PostJobField } from "./post-job-field";
import { PostJobStepHeader } from "./post-job-step-header";

interface JobDescriptionStepProps {
  /** The job's other steps, used to fill template placeholders. */
  templateSource: Omit<JobTemplateSource, "expectedHours">;
}

type JobDescriptionHtmlField = Exclude<keyof JobDescription, "expectedHours">;

interface JobDescriptionEditorField {
  name: JobDescriptionHtmlField;
  label: string;
  placeholder: string;
  required?: boolean;
}

const EDITOR_FIELDS: JobDescriptionEditorField[] = [
  {
    name: "description",
    label: "Job Description",
    placeholder: "Describe the role, day-to-day duties, and team...",
    required: true,
  },
  {
    name: "responsibilities",
    label: "Responsibilities",
    placeholder: "List the key responsibilities...",
  },
  {
    name: "requirements",
    label: "Requirements",
    placeholder: "List the requirements for this role...",
  },
  {
    name: "benefits",
    label: "Benefits",
    placeholder: "List the benefits offered...",
  },
  {
    name: "preferredQualifications",
    label: "Preferred Qualifications",
    placeholder: "List any preferred qualifications...",
  },
  {
    name: "workSchedule",
    label: "Work Schedule",
    placeholder: "e.g. Monday to Friday, 8 AM to 3 PM",
  },
];

export function JobDescriptionStep({
  templateSource,
}: JobDescriptionStepProps) {
  const { control, getValues, setValue, formState } =
    useFormContext<JobDescription>();
  const { templatesByField, isLoading: areTemplatesLoading } = useJobTemplates(
    templateSource.details.jobProfileId,
  );

  const applyTemplate = (name: JobDescriptionHtmlField, content: string) => {
    const values = getJobTemplatePlaceholderValues({
      ...templateSource,
      expectedHours: getValues("expectedHours"),
    });

    setValue(name, fillJobTemplate(content, values), {
      shouldDirty: true,
      shouldValidate: formState.isSubmitted,
    });
  };

  return (
    <>
      <PostJobStepHeader
        title="Job Description"
        description="Describe the responsibilities, requirements, benefits and schedule."
      />

      {EDITOR_FIELDS.map(({ name, label, placeholder, required }) => (
        <PostJobField key={name} name={name}>
          <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => (
              <HtmlEditorWithLabel
                label={label}
                required={required}
                error={fieldState.error?.message}
                actions={
                  name !== "workSchedule" && (
                    <JobTemplateSelect
                      fieldLabel={label}
                      templates={templatesByField[name] ?? []}
                      isLoading={areTemplatesLoading}
                      hasContent={Boolean(stripHtml(field.value))}
                      onApply={(content) => applyTemplate(name, content)}
                    />
                  )
                }
                editorProps={{
                  ref: field.ref,
                  value: field.value,
                  onChange: field.onChange,
                  onBlur: field.onBlur,
                  placeholder,
                }}
              />
            )}
          />
        </PostJobField>
      ))}

      <PostJobField name="expectedHours">
        <Controller
          name="expectedHours"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Expected Hours per Week"
              containerClassName="sm:max-w-xs"
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                value: field.value ?? "",
                onChange: (event) =>
                  field.onChange(
                    event.target.value === ""
                      ? null
                      : Number(event.target.value),
                  ),
                type: "number",
                inputMode: "numeric",
                placeholder: "e.g. 40",
                autoComplete: "off",
                onKeyDown: onlyPositiveInteger,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />
      </PostJobField>
    </>
  );
}
