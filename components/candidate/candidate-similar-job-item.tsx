import Link from "next/link";

import type { ApiCandidateSimilarJob } from "@/lib/schemas";
import {
  formatPayCycleSuffix,
  getJobDetailLink,
  getJobSalaryLabel,
} from "@/lib/utils";

interface CandidateSimilarJobItemProps {
  job: ApiCandidateSimilarJob;
}

export function CandidateSimilarJobItem({ job }: CandidateSimilarJobItemProps) {
  const salaryLabel = getJobSalaryLabel(job);
  const locationLabel = [job.address?.city, job.address?.stateCode]
    .filter(Boolean)
    .join(", ");

  return (
    <li className="flex flex-col gap-1 border-b border-border py-3 first:pt-0 last:border-b-0 last:pb-0">
      <Link
        href={getJobDetailLink(job.slug)}
        className="text-body-md font-semibold text-foreground hover:text-primary hover:underline"
      >
        {job.title}
      </Link>
      {job.school && (
        <p className="text-body-sm text-muted-foreground">{job.school.name}</p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-label-sm text-muted-foreground">{locationLabel}</p>
        {salaryLabel && (
          <p className="text-body-sm font-semibold text-success-600">
            {salaryLabel}
            <span className="text-label-sm font-medium text-muted-foreground">
              {formatPayCycleSuffix(job.showPayBy)}
            </span>
          </p>
        )}
      </div>
    </li>
  );
}
