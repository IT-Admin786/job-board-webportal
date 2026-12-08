import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Avatar, Card } from "@/components/ui";

import { DateFormat } from "@/lib/constants";
import type { ApiCandidateApplication } from "@/lib/schemas";
import {
  formatLastUpdatedLabel,
  getApplicationLocationLabel,
  getAvatarToneClassName,
  getCandidateApplicationDetailLink,
  safeDateFormat,
} from "@/lib/utils";
import { CandidateApplicationStatusBadge } from "./candidate-application-status-badge";

interface CandidateApplicationCardProps {
  application: ApiCandidateApplication;
}

export function CandidateApplicationCard({
  application,
}: CandidateApplicationCardProps) {
  const { job, status, appliedAt, updatedAt } = application;
  const schoolName = job.school?.name;
  const logoUrl = job.school?.logoUrl ?? undefined;
  const appliedLabel = safeDateFormat(appliedAt, DateFormat.MEDIUM_DATE);

  return (
    <Card
      padded="md"
      aria-labelledby={`application-${application.jobApplicationId}`}
      className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6"
    >
      <div className="flex min-w-0 flex-1 items-start gap-4">
        <Avatar
          name={schoolName ?? job.title}
          imageUrl={logoUrl}
          className={logoUrl ? undefined : getAvatarToneClassName(job.jobId)}
        />
        <div className="flex min-w-0 flex-col gap-1">
          <h2
            id={`application-${application.jobApplicationId}`}
            className="truncate text-body-md font-semibold text-foreground"
          >
            {job.title}
          </h2>
          {schoolName && (
            <p className="truncate text-body-sm text-muted-foreground">
              {schoolName}
            </p>
          )}
          <p className="text-label-sm text-muted-foreground">
            {getApplicationLocationLabel(job)}
          </p>
        </div>
      </div>

      <div className="flex flex-col items-start gap-2 md:w-56 md:items-center">
        <p className="text-body-sm text-muted-foreground">
          Applied{" "}
          <time dateTime={appliedAt?.toISOString()}>{appliedLabel}</time>
        </p>
        <CandidateApplicationStatusBadge status={status} />
      </div>

      <div className="flex flex-col items-start gap-2 md:w-48 md:items-end">
        <p className="text-label-sm text-muted-foreground">
          Last updated{" "}
          <time dateTime={updatedAt.toISOString()}>
            {formatLastUpdatedLabel(updatedAt)}
          </time>
        </p>
        <Link
          href={getCandidateApplicationDetailLink(application.jobApplicationId)}
          aria-label={`View details for ${job.title}`}
          className="inline-flex items-center gap-1 text-body-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          View Details
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
