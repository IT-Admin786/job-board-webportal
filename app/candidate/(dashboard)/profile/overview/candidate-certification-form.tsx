"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import {
  createCandidateCertification,
  updateCandidateCertification,
} from "@/lib/api";
import {
  candidateCertificationFormSchema,
  type ApiCandidateCertification,
  type CandidateCertificationFormValues,
} from "@/lib/schemas";
import type {
  CandidateCertificationPayload,
  CandidateProfileEditFormProps,
} from "@/lib/types";
import {
  getCandidateCertificationFormValues,
  getChangedFieldsPayload,
} from "@/lib/utils";
import { useSaveCandidateProfileRecord } from "@/hooks";
import { CandidateCertificationFields } from "./candidate-certification-fields";
import { CandidateProfileSectionForm } from "./candidate-profile-section-form";

interface CandidateCertificationFormProps extends CandidateProfileEditFormProps {
  /** The certification to edit; a new one is added when omitted. */
  certification?: ApiCandidateCertification;
}

export function CandidateCertificationForm({
  certification,
  isRefreshing,
  onCancel,
  onSaved,
}: CandidateCertificationFormProps) {
  const form = useForm<CandidateCertificationFormValues>({
    resolver: zodResolver(candidateCertificationFormSchema),
    mode: "onTouched",
    defaultValues: getCandidateCertificationFormValues(certification),
  });
  const saveCertification = useSaveCandidateProfileRecord(
    (payload: CandidateCertificationPayload) =>
      certification === undefined
        ? createCandidateCertification(payload)
        : updateCandidateCertification(
            certification.contactCertificationId,
            payload,
          ),
  );
  const { setFocus } = form;

  useEffect(() => setFocus("certificationArea"), [setFocus]);

  return (
    <CandidateProfileSectionForm
      form={form}
      isRefreshing={isRefreshing}
      onCancel={onCancel}
      onSaved={onSaved}
      onSave={(values, dirtyFields) =>
        saveCertification.mutateAsync(
          certification === undefined
            ? values
            : getChangedFieldsPayload(values, dirtyFields),
        )
      }
    >
      <CandidateCertificationFields />
    </CandidateProfileSectionForm>
  );
}
