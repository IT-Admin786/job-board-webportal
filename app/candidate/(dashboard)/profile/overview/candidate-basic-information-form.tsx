"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { updateCandidateProfile } from "@/lib/api";
import {
  basicInformationFormSchema,
  type BasicInformationFormValues,
} from "@/lib/schemas";
import type { CandidateProfileEditFormProps } from "@/lib/types";
import { getCandidateProfilePayload } from "@/lib/utils";
import { useUpdateCandidateProfile } from "@/hooks";
import { CandidateBasicInformationFields } from "./candidate-basic-information-fields";
import { CandidateProfileSectionForm } from "./candidate-profile-section-form";

interface CandidateBasicInformationFormProps extends CandidateProfileEditFormProps {
  defaultValues: BasicInformationFormValues;
}

export function CandidateBasicInformationForm({
  defaultValues,
  isRefreshing,
  onCancel,
  onSaved,
}: CandidateBasicInformationFormProps) {
  const form = useForm<BasicInformationFormValues>({
    resolver: zodResolver(basicInformationFormSchema),
    mode: "onTouched",
    defaultValues,
  });
  const updateProfile = useUpdateCandidateProfile(updateCandidateProfile);
  const { setFocus } = form;

  useEffect(() => setFocus("gender"), [setFocus]);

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
      <CandidateBasicInformationFields />
    </CandidateProfileSectionForm>
  );
}
