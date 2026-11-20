import { X } from "lucide-react";

import { Logo } from "@/components/layout";
import { Button } from "@/components/ui";

import { PATHS } from "@/lib/constants";

interface PostJobHeaderProps {
  isEditing?: boolean;
  isSaving: boolean;
  onSaveDraft: () => void;
}

export function PostJobHeader({
  isEditing = false,
  isSaving,
  onSaveDraft,
}: PostJobHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-3 border-b border-border bg-card px-4 py-4 md:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <Logo
          href={PATHS.EMPLOYER.DASHBOARD}
          wordmarkClassName="max-sm:hidden"
        />
        <span aria-hidden="true" className="h-6 w-px bg-border" />
        <h1 className="truncate text-heading-sm font-bold text-foreground">
          {isEditing ? "Edit Draft Job" : "Post a Job"}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="tertiary"
          size="sm"
          disabled={isSaving}
          onClick={onSaveDraft}
        >
          Save Draft
        </Button>
        <Button
          href={PATHS.EMPLOYER.JOBS}
          variant="ghost"
          size="icon-sm"
          aria-label="Close and go back to the dashboard"
          className="border-transparent"
        >
          <X className="size-4" />
        </Button>
      </div>
    </header>
  );
}
