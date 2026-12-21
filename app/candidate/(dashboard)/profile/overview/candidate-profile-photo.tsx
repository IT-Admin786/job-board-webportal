"use client";

import { Camera } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useTransition, type ChangeEvent } from "react";
import { toast } from "sonner";

import { Avatar, Button, Spinner } from "@/components/ui";

import { updateCandidateProfilePhoto } from "@/lib/api";
import { PROFILE_PHOTO_ACCEPT } from "@/lib/constants";
import { profilePhotoSchema } from "@/lib/schemas";
import { hasText } from "@/lib/utils";
import { useUpdateCandidateProfile } from "@/hooks";

interface CandidateProfilePhotoProps {
  fullName: string;
  profileUrl?: string;
}

export function CandidateProfilePhoto({
  fullName,
  profileUrl,
}: CandidateProfilePhotoProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isRefreshing, startRefresh] = useTransition();
  const savePhoto = useUpdateCandidateProfile(updateCandidateProfilePhoto);
  const isUploading = savePhoto.isPending || isRefreshing;

  const uploadPhoto = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.item(0);
    event.target.value = "";
    if (file == null) {
      return;
    }

    const photo = profilePhotoSchema.safeParse(file);
    if (!photo.success) {
      toast.error(photo.error.issues.map(({ message }) => message).join(" "));
      return;
    }

    const response = await savePhoto.mutateAsync(photo.data);
    if (response.success) {
      startRefresh(() => router.refresh());
    }
  };

  return (
    <div className="relative">
      <Avatar
        name={fullName}
        imageUrl={profileUrl}
        size={112}
        shape="circle"
        className="text-heading-lg"
      />
      {isUploading && (
        <div className="absolute inset-0 flex items-center justify-center rounded-full bg-foreground/40">
          <Spinner
            aria-label="Uploading photo"
            className="size-6 text-background"
          />
        </div>
      )}
      <Button
        variant="secondary"
        size="icon-sm"
        aria-label={hasText(profileUrl) ? "Change photo" : "Upload photo"}
        disabled={isUploading}
        className="absolute top-0 right-0 rounded-full shadow-sm ring-2 ring-card"
        onClick={() => inputRef.current?.click()}
      >
        <Camera className="size-4" aria-hidden="true" />
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept={PROFILE_PHOTO_ACCEPT}
        className="hidden"
        onChange={uploadPhoto}
      />
    </div>
  );
}
