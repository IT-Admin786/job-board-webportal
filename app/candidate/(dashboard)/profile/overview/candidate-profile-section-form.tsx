"use client";

import type { ReactNode } from "react";
import {
  FormProvider,
  type FieldValues,
  type UseFormReturn,
} from "react-hook-form";

import { Button } from "@/components/ui";

import type { CandidateProfileEditFormProps } from "@/lib/types";

interface CandidateProfileSectionFormProps<
  TValues extends FieldValues,
> extends CandidateProfileEditFormProps {
  form: UseFormReturn<TValues>;
  onSave: (
    values: TValues,
    dirtyFields: Partial<Record<string, unknown>>,
  ) => Promise<ApiResponse<unknown>>;
  children: ReactNode;
}

export function CandidateProfileSectionForm<TValues extends FieldValues>({
  form,
  isRefreshing,
  onCancel,
  onSaved,
  onSave,
  children,
}: CandidateProfileSectionFormProps<TValues>) {
  const {
    handleSubmit,
    formState: { isDirty, isSubmitting, dirtyFields },
  } = form;
  const isBusy = isSubmitting || isRefreshing;

  const saveForm = async (values: TValues) => {
    const response = await onSave(values, dirtyFields);

    if (response.success) {
      onSaved();
    }
  };

  return (
    <FormProvider {...form}>
      <form
        noValidate
        className="flex flex-col gap-6"
        onSubmit={handleSubmit(saveForm)}
      >
        <fieldset disabled={isBusy} className="flex min-w-0 flex-col gap-6">
          {children}
        </fieldset>
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="secondary" disabled={isBusy} onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" loading={isBusy} disabled={!isDirty}>
            Save Changes
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
