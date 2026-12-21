"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { createCandidateEducation, updateCandidateEducation } from "@/lib/api";
import {
  candidateEducationFormSchema,
  type ApiCandidateEducation,
  type CandidateEducationFormValues,
} from "@/lib/schemas";
import type {
  CandidateEducationPayload,
  CandidateProfileEditFormProps,
} from "@/lib/types";
import {
  getCandidateEducationFormValues,
  getCandidateEducationUpdatePayload,
} from "@/lib/utils";
import { useSaveCandidateProfileRecord } from "@/hooks";
import { CandidateEducationFields } from "./candidate-education-fields";
import { CandidateProfileSectionForm } from "./candidate-profile-section-form";

interface CandidateEducationFormProps extends CandidateProfileEditFormProps {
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
  const saveEducation = useSaveCandidateProfileRecord(
    (payload: CandidateEducationPayload) =>
      education === undefined
        ? createCandidateEducation(payload)
        : updateCandidateEducation(education.contactEducationId, payload),
  );
  const { setFocus } = form;

  useEffect(() => setFocus("educationLevel"), [setFocus]);

  return (
    <CandidateProfileSectionForm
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
    </CandidateProfileSectionForm>
  );
}
