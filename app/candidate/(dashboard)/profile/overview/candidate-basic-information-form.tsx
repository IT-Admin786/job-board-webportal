"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { ProfileSectionForm } from "@/components/profile";

import { updateCandidateProfile } from "@/lib/api";
import {
  basicInformationFormSchema,
  type BasicInformationFormValues,
} from "@/lib/schemas";
import type {
  ProfileEditFormProps,
  UpdateCandidateProfilePayload,
} from "@/lib/types";
import { getCandidateProfilePayload } from "@/lib/utils";
import { useUpdateProfile } from "@/hooks";
import { CandidateBasicInformationFields } from "./candidate-basic-information-fields";

interface CandidateBasicInformationFormProps extends ProfileEditFormProps {
  contactId: string;
  defaultValues: BasicInformationFormValues;
}

export function CandidateBasicInformationForm({
  contactId,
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
  const updateProfile = useUpdateProfile(
    (payload: UpdateCandidateProfilePayload) =>
      updateCandidateProfile(contactId, payload),
  );

  return (
    <ProfileSectionForm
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
    </ProfileSectionForm>
  );
}
