"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { ProfileSectionForm } from "@/components/profile";

import { updateEmployerSchool } from "@/lib/api";
import {
  employerSchoolFormSchema,
  type EmployerSchoolFormValues,
} from "@/lib/schemas";
import type { ProfileEditFormProps } from "@/lib/types";
import { getChangedFieldsPayload } from "@/lib/utils";
import { useSaveProfileRecord } from "@/hooks";
import { EmployerSchoolFields } from "./employer-school-fields";

interface EmployerSchoolFormProps extends ProfileEditFormProps {
  defaultValues: EmployerSchoolFormValues;
}

export function EmployerSchoolForm({
  defaultValues,
  isRefreshing,
  onCancel,
  onSaved,
}: EmployerSchoolFormProps) {
  const form = useForm<EmployerSchoolFormValues>({
    resolver: zodResolver(employerSchoolFormSchema),
    mode: "onTouched",
    defaultValues,
  });
  const saveSchool = useSaveProfileRecord(updateEmployerSchool);

  return (
    <ProfileSectionForm
      form={form}
      isRefreshing={isRefreshing}
      onCancel={onCancel}
      onSaved={onSaved}
      onSave={(values, dirtyFields) =>
        saveSchool.mutateAsync(getChangedFieldsPayload(values, dirtyFields))
      }
    >
      <EmployerSchoolFields />
    </ProfileSectionForm>
  );
}
