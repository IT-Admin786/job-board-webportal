"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { ProfileSectionForm } from "@/components/profile";

import { updateEmployerAccount } from "@/lib/api";
import {
  getEmployerBasicInformationFormSchema,
  type EmployerBasicInformationFormValues,
} from "@/lib/schemas";
import type { ProfileEditFormProps } from "@/lib/types";
import { getChangedFieldsPayload, hasText } from "@/lib/utils";
import { useUpdateProfile } from "@/hooks";
import { EmployerBasicInformationFields } from "./employer-basic-information-fields";

interface EmployerBasicInformationFormProps extends ProfileEditFormProps {
  defaultValues: EmployerBasicInformationFormValues;
}

export function EmployerBasicInformationForm({
  defaultValues,
  isRefreshing,
  onCancel,
  onSaved,
}: EmployerBasicInformationFormProps) {
  const hasSavedMobile = hasText(defaultValues.mobile);
  const form = useForm<EmployerBasicInformationFormValues>({
    resolver: zodResolver(
      getEmployerBasicInformationFormSchema(hasSavedMobile),
    ),
    mode: "onTouched",
    defaultValues,
  });
  const updateAccount = useUpdateProfile(updateEmployerAccount);

  return (
    <ProfileSectionForm
      form={form}
      isRefreshing={isRefreshing}
      onCancel={onCancel}
      onSaved={onSaved}
      onSave={(values, dirtyFields) =>
        updateAccount.mutateAsync(getChangedFieldsPayload(values, dirtyFields))
      }
    >
      <EmployerBasicInformationFields isMobileRequired={hasSavedMobile} />
    </ProfileSectionForm>
  );
}
