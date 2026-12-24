"use client";

import { Pencil } from "lucide-react";

import { Button } from "@/components/ui";

interface ProfileSectionEditButtonProps {
  /** Accessible name, such as "Edit About". */
  label: string;
  disabled: boolean;
  onEdit: () => void;
}

export function ProfileSectionEditButton({
  label,
  disabled,
  onEdit,
}: ProfileSectionEditButtonProps) {
  return (
    <Button
      variant="ghost"
      size="icon-xs"
      aria-label={label}
      disabled={disabled}
      onClick={onEdit}
    >
      <Pencil className="size-3.5" aria-hidden="true" />
    </Button>
  );
}
