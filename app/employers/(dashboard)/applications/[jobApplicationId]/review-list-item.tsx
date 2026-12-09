import { Check } from "lucide-react";

import { ApplicationStatusBadge } from "@/components/employer";

import { DateFormat } from "@/lib/constants";
import { ApiApplicant } from "@/lib/schemas";
import { cn, getApplicantName, pluralize, safeDateFormat } from "@/lib/utils";

interface ReviewListItemProps {
  applicant: ApiApplicant;
  isSelected: boolean;
  isDisabled?: boolean;
  onSelect: (jobApplicationId: string) => void;
}

export function ReviewListItem({
  applicant,
  isSelected,
  isDisabled = false,
  onSelect,
}: ReviewListItemProps) {
  const location = [applicant.city, applicant.state].filter(Boolean).join(", ");
  const details = [
    location,
    applicant.yearsOfExperience == null
      ? null
      : pluralize({
          length: applicant.yearsOfExperience,
          singular: "year",
          plural: "years",
          empty: "Less than a year",
          showCount: true,
        }),
  ].filter(Boolean);

  return (
    <button
      type="button"
      aria-current={isSelected ? "true" : undefined}
      disabled={isDisabled}
      onClick={() => onSelect(applicant.jobApplicationId)}
      className={cn(
        "flex w-full flex-col gap-1 rounded-lg border border-border bg-card px-4 py-3.5 text-left transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60",
        isSelected && "border-primary bg-primary-subtle",
      )}
    >
      <span className="flex items-center gap-2">
        {isSelected && (
          <Check className="size-4 text-primary" aria-hidden="true" />
        )}
        <span className="text-body-md font-semibold text-foreground">
          {getApplicantName(applicant)}
        </span>
        {isSelected && <span className="sr-only">(currently viewing)</span>}
      </span>
      {details.length > 0 && (
        <span className="text-body-sm text-muted-foreground">
          {details.join(" · ")}
        </span>
      )}
      <span className="flex items-center gap-2 text-caption text-muted-foreground">
        {applicant.appliedAt &&
          `Applied ${safeDateFormat(applicant.appliedAt, DateFormat.DATE)}`}
        <ApplicationStatusBadge status={applicant.status} />
      </span>
    </button>
  );
}
