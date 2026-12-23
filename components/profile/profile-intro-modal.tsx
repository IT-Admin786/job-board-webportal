"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";

import { InputWithLabel, Modal, ModalHeader } from "@/components/common";
import { ProfilePhotoField } from "@/components/profile/profile-photo-field";
import { ProfileSectionForm } from "@/components/profile/profile-section-form";

import { saveProfileIntro } from "@/lib/api";
import {
  profileIntroFormSchema,
  type ProfileIntroFormValues,
  type ProfileNameFormValues,
} from "@/lib/schemas";
import type {
  ProfileEditFormProps,
  ProfileIntroPayload,
  ProfileIntroSavers,
} from "@/lib/types";
import { getChangedFieldsPayload } from "@/lib/utils";
import { useUpdateProfile } from "@/hooks";

interface ProfileIntroModalProps
  extends ProfileEditFormProps, ProfileIntroSavers {
  defaultValues: ProfileNameFormValues;
  fullName: string;
  profileUrl?: string;
}

/** Open while mounted, so every opening starts fresh. */
export function ProfileIntroModal({
  defaultValues,
  fullName,
  profileUrl,
  saveNames,
  savePhoto,
  isRefreshing,
  onCancel,
  onSaved,
}: ProfileIntroModalProps) {
  const router = useRouter();
  const form = useForm<ProfileIntroFormValues>({
    resolver: zodResolver(profileIntroFormSchema),
    mode: "onTouched",
    defaultValues: { ...defaultValues, photo: null },
  });
  const saveIntro = useUpdateProfile((payload: ProfileIntroPayload) =>
    saveProfileIntro(payload, { saveNames, savePhoto }),
  );
  const isSubmitting = form.formState.isSubmitting;

  return (
    <Modal
      isOpen
      onClose={onCancel}
      isDismissable={!isSubmitting && !isRefreshing}
      className="max-w-md gap-6"
    >
      <ModalHeader
        title="Edit Profile"
        subtitle="Update your photo and name."
      />
      <ProfileSectionForm
        form={form}
        isRefreshing={isRefreshing}
        onCancel={onCancel}
        onSaved={onSaved}
        onSave={async ({ photo, ...names }, dirtyFields) => {
          const response = await saveIntro.mutateAsync({
            names: getChangedFieldsPayload(names, dirtyFields),
            photo,
          });
          const isOnlyNameSaved =
            !response.success && response.data !== undefined;

          if (isOnlyNameSaved) {
            form.resetField("firstName", { defaultValue: names.firstName });
            form.resetField("lastName", { defaultValue: names.lastName });
            router.refresh();
          }

          return response;
        }}
      >
        <ProfilePhotoField fullName={fullName} profileUrl={profileUrl} />

        <div className="flex flex-col gap-4 text-left">
          <Controller
            control={form.control}
            name="firstName"
            render={({ field, fieldState }) => (
              <InputWithLabel
                label="First Name"
                required
                error={fieldState.error?.message}
                inputProps={{
                  ...field,
                  autoComplete: "given-name",
                  invalid: fieldState.invalid,
                }}
              />
            )}
          />

          <Controller
            control={form.control}
            name="lastName"
            render={({ field, fieldState }) => (
              <InputWithLabel
                label="Last Name"
                error={fieldState.error?.message}
                inputProps={{
                  ...field,
                  autoComplete: "family-name",
                  invalid: fieldState.invalid,
                }}
              />
            )}
          />
        </div>
      </ProfileSectionForm>
    </Modal>
  );
}
