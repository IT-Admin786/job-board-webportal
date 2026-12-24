"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { ProfileSectionForm } from "@/components/profile";

import { createCandidateEducation, updateCandidateEducation } from "@/lib/api";
import {
  candidateEducationFormSchema,
  type ApiCandidateEducation,
  type CandidateEducationFormValues,
} from "@/lib/schemas";
import type {
  CandidateEducationPayload,
  ProfileEditFormProps,
} from "@/lib/types";
import {
  getCandidateEducationFormValues,
  getCandidateEducationUpdatePayload,
} from "@/lib/utils";
import { useSaveProfileRecord } from "@/hooks";
import { CandidateEducationFields } from "./candidate-education-fields";

interface CandidateEducationFormProps extends ProfileEditFormProps {
  /** The education to edit; a new one is added when omitted. */
  education?: ApiCandidateEducation;
}

export function CandidateEducationForm({
  education,
  isRefreshing,
  onCancel,
  onSaved,
}: CandidateEducationFormProps) {
  const form = useForm<CandidateEducationFormValues>({
    resolver: zodResolver(candidateEducationFormSchema),
    mode: "onTouched",
    defaultValues: getCandidateEducationFormValues(education),
  });
  const saveEducation = useSaveProfileRecord(
    (payload: CandidateEducationPayload) =>
      education === undefined
        ? createCandidateEducation(payload)
        : updateCandidateEducation(education.contactEducationId, payload),
  );

  return (
    <ProfileSectionForm
      form={form}
      isRefreshing={isRefreshing}
      onCancel={onCancel}
      onSaved={onSaved}
      onSave={(values, dirtyFields) =>
        saveEducation.mutateAsync(
          education === undefined
            ? values
            : getCandidateEducationUpdatePayload(
                education,
                values,
                dirtyFields,
              ),
        )
      }
    >
      <CandidateEducationFields />
    </ProfileSectionForm>
  );
}
