"use client";

import { BookmarkIcon, ClockIcon, ExternalLinkIcon } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";

import { Avatar, Badge, Button, Card } from "@/components/ui";

import {
  CONTRACT_TYPE_LABELS,
  LOCATION_TYPE_LABELS,
  LOCATION_TYPE_TONE,
} from "@/lib/constants";
import type { ApiJob } from "@/lib/schemas/jobs";
import { formatPostedLabel, formatSalaryRange } from "@/lib/utils";

interface JobCardProps {
  job: ApiJob;
  /** Highlights the card as the current selection (e.g. synced with the map). */
  selected?: boolean;
  onToggleSave?: (jobId: string) => void;
  onOpenExternal?: (jobId: string) => void;
  className?: string;
}

export function JobCard({
  job,
  selected = false,
  onToggleSave,
  onOpenExternal,
  className,
}: JobCardProps) {
  const hasSalary = !job.doNotDisclosePay && Boolean(job.minPay || job.maxPay);
  const salaryLabel = hasSalary
    ? formatSalaryRange(job.minPay ?? 0, job.maxPay ?? 0)
    : null;

  return (
    <Card
      interactive
      className={className}
      selected={selected}
      layout="container"
    >
      <div className="flex items-start gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <Avatar name={job.title} size={40} />
          <div className="flex min-w-0 flex-col gap-0.5">
            <Link
              href={`/jobs/${job.jobId}` as Route}
              className="text-heading-sm font-semibold text-foreground hover:text-primary"
            >
              {job.title}
            </Link>
          </div>
        </div>

        <ul className="flex shrink-0 items-center gap-1">
          <li>
            <Button
              onClick={() => onToggleSave?.(job.jobId)}
              variant="ghost"
              size="icon"
              title={`Save ${job.title}`}
            >
              <BookmarkIcon />
            </Button>
          </li>
          <li>
            <Button
              onClick={() => onOpenExternal?.(job.jobId)}
              variant="ghost"
              title={`Open ${job.title} in a new tab`}
              size="icon"
            >
              <ExternalLinkIcon />
            </Button>
          </li>
        </ul>
      </div>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-body-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <ClockIcon size={16} />
          {formatPostedLabel(job.postedOn)}
        </span>
      </div>

      <div className="flex flex-col items-start gap-3 mobile:flex-row mobile:items-center mobile:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {job.contractType ? (
            <Badge tone="neutral">{CONTRACT_TYPE_LABELS[job.contractType]}</Badge>
          ) : null}
          {job.locationType ? (
            <Badge tone={LOCATION_TYPE_TONE[job.locationType]}>
              {LOCATION_TYPE_LABELS[job.locationType]}
            </Badge>
          ) : null}
        </div>
        {salaryLabel ? (
          <span className="whitespace-nowrap text-body-md font-semibold text-success-subtle-foreground">
            {salaryLabel}
          </span>
        ) : null}
      </div>
    </Card>
  );
}
