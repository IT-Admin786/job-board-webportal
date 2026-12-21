import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface CandidateProfileEmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Such as the button that adds the first entry; shown beside the text. */
  action?: ReactNode;
  /** Draws a dashed box around it, for empty states inside the summary card. */
  isBoxed?: boolean;
}

export function CandidateProfileEmptyState({
  icon: Icon,
  title,
  description,
  action,
  isBoxed = false,
}: CandidateProfileEmptyStateProps) {
  const hasAction = action !== undefined;

  return (
    <div
      className={cn(
        "@container",
        isBoxed && "rounded-lg border border-dashed border-border bg-muted p-4",
      )}
    >
      <div className="flex flex-col gap-4 @md:flex-row @md:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <span
            aria-hidden="true"
            className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary-subtle"
          >
            <Icon className="size-8 text-primary" />
          </span>
          <div className="flex min-w-0 flex-col gap-0.5">
            <p className="text-body-sm font-semibold text-foreground">
              {title}
            </p>
            <p className="text-body-sm text-muted-foreground">{description}</p>
          </div>
        </div>
        {hasAction && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}
