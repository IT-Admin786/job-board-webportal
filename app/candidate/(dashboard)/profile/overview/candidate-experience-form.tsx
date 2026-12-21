"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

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
  CandidateProfileEditFormProps,
} from "@/lib/types";
import {
  getCandidateExperienceFormValues,
  getChangedFieldsPayload,
} from "@/lib/utils";
import { useSaveCandidateProfileRecord } from "@/hooks";
import { CandidateExperienceFields } from "./candidate-experience-fields";
import { CandidateProfileSectionForm } from "./candidate-profile-section-form";

interface CandidateExperienceFormProps extends CandidateProfileEditFormProps {
  /** The experience to edit; a new one is added when omitted. */
  experience?: ApiApplicantEmploymentHistory;
}

export function CandidateExperienceForm({
  experience,
  isRefreshing,
  onCancel,
  onSaved,
}: CandidateExperienceFormProps) {
  const form = useForm<CandidateExperienceFormValues>({
    resolver: zodResolver(candidateExperienceFormSchema),
    mode: "onTouched",
    defaultValues: getCandidateExperienceFormValues(experience),
  });
  const saveExperience = useSaveCandidateProfileRecord(
    (payload: CandidateExperiencePayload) =>
      experience === undefined
        ? createCandidateExperience(payload)
        : updateCandidateExperience(
            experience.contactEmploymentHistoryId,
            payload,
          ),
  );
  const { setFocus } = form;

  useEffect(() => setFocus("title"), [setFocus]);

  return (
    <CandidateProfileSectionForm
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
      <CandidateExperienceFields />
    </CandidateProfileSectionForm>
  );
}
