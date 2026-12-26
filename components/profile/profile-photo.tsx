import { Avatar } from "@/components/ui";

interface ProfilePhotoProps {
  fullName: string;
  profileUrl?: string;
}

export function ProfilePhoto({ fullName, profileUrl }: ProfilePhotoProps) {
  return (
    <Avatar
      name={fullName}
      imageUrl={profileUrl}
      size={112}
      shape="circle"
      className="text-heading-lg"
    />
  );
}
