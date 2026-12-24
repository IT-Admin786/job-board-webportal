"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { ProfileAboutFields, ProfileSectionForm } from "@/components/profile";

import { updateEmployerAccount } from "@/lib/api";
import { aboutFormSchema, type AboutFormValues } from "@/lib/schemas";
import type { ProfileEditFormProps } from "@/lib/types";
import { getChangedFieldsPayload } from "@/lib/utils";
import { useUpdateProfile } from "@/hooks";

interface EmployerAboutFormProps extends ProfileEditFormProps {
  defaultValues: AboutFormValues;
}

export function EmployerAboutForm({
  defaultValues,
  isRefreshing,
  onCancel,
  onSaved,
}: EmployerAboutFormProps) {
  const form = useForm<AboutFormValues>({
    resolver: zodResolver(aboutFormSchema),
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
      <ProfileAboutFields bioPlaceholder="Tell candidates about yourself and the people you hire" />
    </ProfileSectionForm>
  );
}
