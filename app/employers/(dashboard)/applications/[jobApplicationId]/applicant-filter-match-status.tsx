import { CircleAlert, Loader2, SearchX } from "lucide-react";

import { Button } from "@/components/ui";

import { APPLICATION_STATUS_LABELS } from "@/lib/constants";
import { JobApplicationStatusEnum } from "@/lib/types";
import { cn, pluralize } from "@/lib/utils";

interface ApplicantFilterMatchStatusProps {
  isCalculating: boolean;
  isError: boolean;
  matchCount: number;
  appliedCount: number;
  stage: JobApplicationStatusEnum;
  onRetry: () => void;
}

export function ApplicantFilterMatchStatus({
  isCalculating,
  isError,
  matchCount,
  appliedCount,
  stage,
  onRetry,
}: ApplicantFilterMatchStatusProps) {
  const isSettled = !isCalculating && !isError;

  const renderContent = () => {
    if (isCalculating) {
      return (
        <div className="flex gap-2">
          <Loader2
            aria-hidden="true"
            className="mt-0.5 size-4 animate-spin motion-reduce:animate-none"
          />
          <div>
            <p className="text-body-md font-semibold">Calculating matches…</p>
            <p className="text-body-sm text-muted-foreground">
              Your selected criteria are being checked.
            </p>
          </div>
        </div>
      );
    }

    if (isError) {
      return (
        <div className="flex gap-2">
          <CircleAlert
            aria-hidden="true"
            className="mt-0.5 size-4 text-destructive"
          />
          <div className="flex-1">
            <p className="text-body-md font-semibold">
              Could not calculate matches
            </p>
            <p className="text-body-sm text-muted-foreground">
              Your selections are saved. Try again.
            </p>
          </div>
          <Button size="sm" variant="ghost" onClick={onRetry}>
            Retry
          </Button>
        </div>
      );
    }

    if (matchCount === 0) {
      return (
        <div className="flex gap-2">
          <SearchX aria-hidden="true" className="mt-0.5 size-4" />
          <div>
            <p className="text-body-md font-semibold">No applicants match</p>
            <p className="text-body-sm text-muted-foreground">
              Try widening the date range or removing a filter.
            </p>
          </div>
        </div>
      );
    }

    return (
      <>
        <p className="text-body-md font-semibold">
          {pluralize({
            length: matchCount,
            singular: "matching applicant",
            plural: "matching applicants",
            empty: "No matching applicants",
            showCount: true,
          })}
        </p>
        <p className="text-body-sm text-muted-foreground">
          {APPLICATION_STATUS_LABELS[stage]} ·{" "}
          {pluralize({
            length: appliedCount,
            singular: "1 filter applied",
            plural: `${appliedCount} filters applied`,
            empty: "No filters applied",
          })}
        </p>
      </>
    );
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "m-4 rounded-lg border border-border p-3",
        isError && "border-destructive bg-destructive-subtle",
        isSettled && matchCount === 0 && "bg-muted",
        isSettled && matchCount > 0 && "bg-primary-subtle",
      )}
    >
      {renderContent()}
    </div>
  );
}
