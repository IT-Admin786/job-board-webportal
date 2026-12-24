"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { ProfileAboutFields, ProfileSectionForm } from "@/components/profile";

import { updateCandidateProfile } from "@/lib/api";
import { aboutFormSchema, type AboutFormValues } from "@/lib/schemas";
import type {
  ProfileEditFormProps,
  UpdateCandidateProfilePayload,
} from "@/lib/types";
import { getCandidateProfilePayload } from "@/lib/utils";
import { useUpdateProfile } from "@/hooks";

interface CandidateAboutFormProps extends ProfileEditFormProps {
  contactId: string;
  defaultValues: AboutFormValues;
}

export function CandidateAboutForm({
  contactId,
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
      <ProfileAboutFields bioPlaceholder="Tell employers a little about yourself" />
    </ProfileSectionForm>
  );
}
