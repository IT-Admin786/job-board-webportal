"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { updateCandidateProfile } from "@/lib/api";
import { aboutFormSchema, type AboutFormValues } from "@/lib/schemas";
import type { CandidateProfileEditFormProps } from "@/lib/types";
import { getCandidateProfilePayload } from "@/lib/utils";
import { useUpdateCandidateProfile } from "@/hooks";
import { CandidateAboutFields } from "./candidate-about-fields";
import { CandidateProfileSectionForm } from "./candidate-profile-section-form";

interface CandidateAboutFormProps extends CandidateProfileEditFormProps {
  defaultValues: AboutFormValues;
}

export function CandidateAboutForm({
  defaultValues,
  isRefreshing,
  onCancel,
  onSaved,
}: CandidateAboutFormProps) {
  const form = useForm<AboutFormValues>({
    resolver: zodResolver(aboutFormSchema),
    mode: "onTouched",
    defaultValues,
  });
  const updateProfile = useUpdateCandidateProfile(updateCandidateProfile);
  const { setFocus } = form;

  useEffect(() => setFocus("firstName"), [setFocus]);

  return (
    <CandidateProfileSectionForm
      form={form}
      isRefreshing={isRefreshing}
      onCancel={onCancel}
      onSaved={onSaved}
      onSave={(values, dirtyFields) =>
        updateProfile.mutateAsync(
          getCandidateProfilePayload(values, dirtyFields),
        )
      }
    >
      <CandidateAboutFields />
    </CandidateProfileSectionForm>
  );
}
