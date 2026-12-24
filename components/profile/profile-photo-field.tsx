"use client";

import { Camera } from "lucide-react";
import { useEffect, useId, useRef, useState, type ChangeEvent } from "react";
import { useFormContext, useFormState } from "react-hook-form";

import { ProfilePhoto } from "@/components/profile/profile-photo";
import { Button } from "@/components/ui";

import { DOCUMENT_MAX_SIZE_IN_MB, PROFILE_PHOTO_ACCEPT } from "@/lib/constants";
import { profilePhotoSchema, type ProfileIntroFormValues } from "@/lib/schemas";
import { hasText } from "@/lib/utils";

interface ProfilePhotoFieldProps {
  fullName: string;
  /** The saved photo, shown until a new one is picked. */
  profileUrl?: string;
}

export function ProfilePhotoField({
  fullName,
  profileUrl,
}: ProfilePhotoFieldProps) {
  const { control, setValue, setError, clearErrors } =
    useFormContext<ProfileIntroFormValues>();
  const { errors } = useFormState({ control, name: "photo" });
  const inputRef = useRef<HTMLInputElement>(null);
  const messageId = useId();
  const [previewUrl, setPreviewUrl] = useState<string>();
  const errorMessage = errors.photo?.message;

  useEffect(
    () => () => {
      if (previewUrl !== undefined) {
        URL.revokeObjectURL(previewUrl);
      }
    },
    [previewUrl],
  );

  const pickPhoto = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.item(0);
    event.target.value = "";
    if (file == null) {
      return;
    }

    const photo = profilePhotoSchema.safeParse(file);
    if (!photo.success) {
      setError("photo", {
        message: photo.error.issues.map(({ message }) => message).join(" "),
      });
      return;
    }

    clearErrors("photo");
    setValue("photo", photo.data, { shouldDirty: true });
    setPreviewUrl(URL.createObjectURL(photo.data));
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <ProfilePhoto fullName={fullName} profileUrl={previewUrl ?? profileUrl} />
      <Button
        variant="secondary"
        size="sm"
        leadingIcon={<Camera className="size-4" aria-hidden="true" />}
        aria-describedby={messageId}
        aria-invalid={errorMessage !== undefined}
        onClick={() => inputRef.current?.click()}
      >
        {previewUrl !== undefined || hasText(profileUrl)
          ? "Change Photo"
          : "Upload Photo"}
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept={PROFILE_PHOTO_ACCEPT}
        className="hidden"
        onChange={pickPhoto}
      />
      {errorMessage === undefined ? (
        <p id={messageId} className="text-caption text-muted-foreground">
          JPG or PNG, up to {DOCUMENT_MAX_SIZE_IN_MB}MB.
        </p>
      ) : (
        <p
          id={messageId}
          role="alert"
          className="text-caption text-destructive"
        >
          {errorMessage}
        </p>
      )}
    </div>
  );
}
