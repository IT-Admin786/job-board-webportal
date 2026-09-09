"use client";

import {
  BookmarkCheck,
  BookmarkIcon,
  CheckIcon,
  ClockIcon,
  ExternalLinkIcon,
  MapPin,
} from "lucide-react";
import type { Route } from "next";
import Link from "next/link";

import { Avatar, Badge, Button, Card } from "@/components/ui";

import {
  JOB_TYPE_LABELS,
  WORK_MODE_LABELS,
  WORK_MODE_TONE,
} from "@/lib/constants";
import type { JobSummary } from "@/lib/types";
import { formatSalaryRange } from "@/lib/utils";

interface JobCardProps {
  job: JobSummary;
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
  const hasLocation = Boolean(job.location.city);
  const hasSalary = job.salary.max > 0;
  const salaryLabel = hasSalary
    ? formatSalaryRange(job.salary.min, job.salary.max, job.salary.currency)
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
          <Avatar
            name={job.companyName}
            imageUrl={job.companyLogoUrl}
            size={40}
          />
          <div className="flex min-w-0 flex-col gap-0.5">
            <Link
              href={`/jobs/${job.id}` as Route}
              className="text-heading-sm font-semibold text-foreground hover:text-primary"
            >
              {job.title}
            </Link>
            {job.companyName ? (
              <span className="text-body-md text-muted-foreground">
                {job.companyName}
              </span>
            ) : null}
          </div>
        </div>

        <ul className="flex shrink-0 items-center gap-1">
          <li>
            <Button
              disabled={Boolean(job.isSaved)}
              onClick={() => onToggleSave?.(job.id)}
              variant="ghost"
              size="icon"
              title={
                job.isSaved
                  ? `Remove ${job.title} from saved jobs`
                  : `Save ${job.title}`
              }
            >
              {job.isSaved ? <BookmarkCheck /> : <BookmarkIcon />}
            </Button>
          </li>
          <li>
            <Button
              onClick={() => onOpenExternal?.(job.id)}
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
        {hasLocation ? (
          <span className="inline-flex items-center gap-1">
            <MapPin size={16} />
            {job.location.city}, {job.location.region}
          </span>
        ) : null}
        {hasLocation && job.location.distanceLabel ? (
          <>
            <span className="text-muted-foreground" aria-hidden="true">
              •
            </span>
            <span className="inline-flex items-center gap-1">
              {job.location.distanceLabel}
            </span>
          </>
        ) : null}
        {hasLocation ? (
          <span className="text-muted-foreground" aria-hidden="true">
            •
          </span>
        ) : null}
        <span className="inline-flex items-center gap-1">
          <ClockIcon size={16} />
          {job.postedLabel}
        </span>
      </div>

      <div className="flex flex-col items-start gap-3 mobile:flex-row mobile:items-center mobile:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="neutral">{JOB_TYPE_LABELS[job.jobType]}</Badge>
          <Badge tone={WORK_MODE_TONE[job.workMode]}>
            {WORK_MODE_LABELS[job.workMode]}
          </Badge>
          {job.isEasyApply ? (
            <Badge tone="success" icon={<CheckIcon size={12} />}>
              Easy Apply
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
