"use client";

import { Pencil } from "lucide-react";

import { Button } from "@/components/ui";

interface CandidateProfileSectionEditButtonProps {
  /** Accessible name, such as "Edit About". */
  label: string;
  disabled: boolean;
  onEdit: () => void;
}

export function CandidateProfileSectionEditButton({
  label,
  disabled,
  onEdit,
}: CandidateProfileSectionEditButtonProps) {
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
