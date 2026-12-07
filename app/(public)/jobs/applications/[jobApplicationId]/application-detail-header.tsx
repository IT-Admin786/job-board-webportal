import { CandidateApplicationStatusBadge } from "@/components/candidate";
import { Avatar, Card } from "@/components/ui";

import type { ApiCandidateApplicationDetails } from "@/lib/schemas";
import {
  formatPayCycleSuffix,
  getApplicationJobMetaLabel,
  getAvatarToneClassName,
  getJobSalaryLabel,
} from "@/lib/utils";

interface ApplicationDetailHeaderProps {
  application: ApiCandidateApplicationDetails;
}

export function ApplicationDetailHeader({
  application,
}: ApplicationDetailHeaderProps) {
  const { job, status } = application;
  const schoolName = job.school?.name;
  const logoUrl = job.school?.logoUrl ?? undefined;
  const metaLabel = getApplicationJobMetaLabel(job);
  const salaryLabel = getJobSalaryLabel(job);

  return (
    <Card
      as="header"
      padded="md"
      className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
    >
      <div className="flex min-w-0 items-start gap-4">
        <Avatar
          name={schoolName ?? job.title}
          imageUrl={logoUrl}
          size={56}
          className={logoUrl ? undefined : getAvatarToneClassName(job.jobId)}
        />
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-heading-sm font-bold text-foreground">
            {job.title}
          </h1>
          <p className="flex flex-wrap items-center gap-x-2 text-body-sm text-muted-foreground">
            {schoolName && (
              <span className="font-medium text-primary">{schoolName}</span>
            )}
            {schoolName && metaLabel && <span aria-hidden="true">•</span>}
            {metaLabel && <span>{metaLabel}</span>}
          </p>
          {salaryLabel && (
            <p className="text-body-md font-semibold text-success-600">
              {salaryLabel}
              <span className="text-body-sm font-medium text-muted-foreground">
                {formatPayCycleSuffix(job.showPayBy)}
              </span>
            </p>
          )}
        </div>
      </div>
      <CandidateApplicationStatusBadge status={status} />
    </Card>
  );
}
