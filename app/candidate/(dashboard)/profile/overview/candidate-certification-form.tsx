"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { ProfileSectionForm } from "@/components/profile";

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
  ProfileEditFormProps,
} from "@/lib/types";
import {
  getCandidateCertificationFormValues,
  getChangedFieldsPayload,
} from "@/lib/utils";
import { useSaveProfileRecord } from "@/hooks";
import { CandidateCertificationFields } from "./candidate-certification-fields";

interface CandidateCertificationFormProps extends ProfileEditFormProps {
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
  const saveCertification = useSaveProfileRecord(
    (payload: CandidateCertificationPayload) =>
      certification === undefined
        ? createCandidateCertification(payload)
        : updateCandidateCertification(
            certification.contactCertificationId,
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
        saveCertification.mutateAsync(
          certification === undefined
            ? values
            : getChangedFieldsPayload(values, dirtyFields),
        )
      }
    >
      <CandidateCertificationFields />
    </ProfileSectionForm>
  );
}
