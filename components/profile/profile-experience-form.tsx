"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { ProfileExperienceFields } from "@/components/profile/profile-experience-fields";
import { ProfileSectionForm } from "@/components/profile/profile-section-form";

import {
  createCandidateExperience,
  updateCandidateExperience,
} from "@/lib/api";
import {
  candidateExperienceFormSchema,
  type ApiApplicantEmploymentHistory,
  type CandidateExperienceFormValues,
} from "@/lib/schemas";
import type {
  CandidateExperiencePayload,
  ProfileEditFormProps,
} from "@/lib/types";
import {
  getCandidateExperienceFormValues,
  getChangedFieldsPayload,
} from "@/lib/utils";
import { useSaveProfileRecord } from "@/hooks";

interface ProfileExperienceFormProps extends ProfileEditFormProps {
  /** The experience to edit; a new one is added when omitted. */
  experience?: ApiApplicantEmploymentHistory;
}

export function ProfileExperienceForm({
  experience,
  isRefreshing,
  onCancel,
  onSaved,
}: ProfileExperienceFormProps) {
  const form = useForm<CandidateExperienceFormValues>({
    resolver: zodResolver(candidateExperienceFormSchema),
    mode: "onTouched",
    defaultValues: getCandidateExperienceFormValues(experience),
  });
  const saveExperience = useSaveProfileRecord(
    (payload: CandidateExperiencePayload) =>
      experience === undefined
        ? createCandidateExperience(payload)
        : updateCandidateExperience(
            experience.contactEmploymentHistoryId,
            payload,
          ),
  );

  return (
    <ProfileSectionForm
      form={form}
      isRefreshing={isRefreshing}
      onCancel={onCancel}
      onSaved={onSaved}
      onSave={(values, dirtyFields) =>
        saveExperience.mutateAsync(
          experience === undefined
            ? values
            : getChangedFieldsPayload(values, dirtyFields),
        )
      }
    >
      <ProfileExperienceFields />
    </ProfileSectionForm>
  );
}
