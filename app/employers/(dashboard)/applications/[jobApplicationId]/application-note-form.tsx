"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useId } from "react";
import { Controller, useForm } from "react-hook-form";

import { TextareaWithLabel } from "@/components/common";
import { Button } from "@/components/ui";

import {
  ApplicantNoteForm,
  applicantNoteFormDefaultValues,
  applicantNoteFormSchema,
} from "@/lib/schemas";

interface ApplicationNoteFormProps {
  label: string;
  submitLabel: string;
  defaultValues?: ApplicantNoteForm;
  autoFocus?: boolean;
  onSubmit: (values: ApplicantNoteForm) => Promise<boolean>;
  onCancel?: () => void;
}

export function ApplicationNoteForm({
  label,
  submitLabel,
  defaultValues = applicantNoteFormDefaultValues,
  autoFocus = false,
  onSubmit,
  onCancel,
}: ApplicationNoteFormProps) {
  const formId = useId();
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<ApplicantNoteForm>({
    resolver: zodResolver(applicantNoteFormSchema),
    mode: "onTouched",
    defaultValues,
  });

  const submit = async (values: ApplicantNoteForm) => {
    const isSaved = await onSubmit(values);

    if (isSaved) reset(applicantNoteFormDefaultValues);
  };

  return (
    <form
      className="flex flex-col gap-3"
      aria-label={label}
      onSubmit={handleSubmit(submit)}
      noValidate
    >
      <Controller
        control={control}
        name="note"
        render={({ field, fieldState }) => (
          <TextareaWithLabel
            label={label}
            error={fieldState.error?.message}
            labelProps={{ htmlFor: `${formId}-note`, className: "sr-only" }}
            textareaProps={{
              ...field,
              id: `${formId}-note`,
              rows: 3,
              placeholder: "Write a note for your team...",
              disabled: isSubmitting,
              invalid: fieldState.invalid,
              autoFocus,
            }}
          />
        )}
      />
      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button
            variant="secondary"
            size="sm"
            disabled={isSubmitting}
            onClick={onCancel}
          >
            Cancel
          </Button>
        )}
        <Button type="submit" size="sm" loading={isSubmitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
