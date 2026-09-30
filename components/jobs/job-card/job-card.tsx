"use client";

import { ClockIcon, ExternalLinkIcon, MapPin } from "lucide-react";
import Link from "next/link";

import { ShareDialog } from "@/components/common";
import { Avatar, Badge, Button, Card } from "@/components/ui";

import type { JobCardJob } from "@/lib/schemas/jobs";
import {
  capitalize,
  cn,
  formatMoneyRange,
  formatPayCycleSuffix,
  formatPostedLabel,
  getAvatarToneClassName,
  getContractTypeTone,
  getJobDetailLink,
  getLocationTypeTone,
  removeDelimiters,
} from "@/lib/utils";

interface JobCardProps {
  job: JobCardJob;
  /** "compact" is a smaller, avatar+price+title+tags card for tight spaces like "Similar Jobs" rails. */
  variant?: "default" | "compact";
  /** Highlights the card as the current selection (e.g. synced with the map). */
  selected?: boolean;
  /** Stand-in for the employer name until the list endpoint returns one — pass a resolved category/school label. */
  subtitle?: string | null;
  className?: string;
}

export function JobCard({
  job,
  variant = "default",
  selected = false,
  subtitle,
  className,
}: JobCardProps) {
  const hasSalary = !job.doNotDisclosePay && Boolean(job.minPay || job.maxPay);
  const salaryLabel = hasSalary
    ? formatMoneyRange(job.minPay, job.maxPay, true)
    : null;
  const locationLabel = job.address
    ? `${job.address.city}, ${job.address.stateCode}`
    : null;

  if (variant === "compact") {
    return (
      <Link
        href={getJobDetailLink(job.slug)}
        className={cn("block h-full", className)}
      >
        <Card interactive selected={selected} className="h-full">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Avatar
              name={job.title}
              size={32}
              className={getAvatarToneClassName(job.jobId)}
            />
            {salaryLabel ? (
              <span className="whitespace-nowrap text-body-sm font-semibold text-success-600">
                {salaryLabel}
                {formatPayCycleSuffix(job.paymentCycle)}
              </span>
            ) : null}
          </div>
          <p className="mt-2 whitespace-normal text-body-md font-semibold text-foreground">
            {job.title}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {job.contractType ? (
              <Badge tone={getContractTypeTone(job.contractType)}>
                {capitalize(removeDelimiters(job.contractType))}
              </Badge>
            ) : null}
            {job.locationType ? (
              <Badge tone={getLocationTypeTone(job.locationType)}>
                {capitalize(removeDelimiters(job.locationType))}
              </Badge>
            ) : null}
          </div>
        </Card>
      </Link>
    );
  }

  return (
    <Card
      interactive
      className={cn("h-full", className)}
      selected={selected}
      layout="container"
    >
      <div className="flex items-start justify-between gap-2">
        <Avatar
          name={job.title}
          size={40}
          className={getAvatarToneClassName(job.jobId)}
        />
        <ul className="flex shrink-0 items-center gap-1">
          <li></li>
          <li>
            <ShareDialog
              title={job.title}
              path={getJobDetailLink(job.slug)}
              dialogTitle="Share this job"
            >
              <Button variant="ghost" title={`Share ${job.title}`} size="icon">
                <ExternalLinkIcon />
              </Button>
            </ShareDialog>
          </li>
        </ul>
      </div>

      <div className="flex flex-col gap-0.5">
        <Link
          href={getJobDetailLink(job.slug)}
          className="text-heading-sm font-semibold text-foreground hover:text-primary"
        >
          {job.title}
        </Link>
        {subtitle ? (
          <span className="text-body-sm text-muted-foreground">{subtitle}</span>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-body-sm text-muted-foreground">
        {locationLabel ? (
          <span className="inline-flex items-center gap-1">
            <MapPin size={16} />
            {locationLabel}
          </span>
        ) : null}
        {locationLabel ? <span aria-hidden="true">•</span> : null}
        <span className="inline-flex items-center gap-1">
          <ClockIcon size={16} />
          {formatPostedLabel(job.postedOn)}
        </span>
      </div>

      {salaryLabel ? (
        <p className="text-heading-sm font-bold text-success-600">
          {salaryLabel}
          {formatPayCycleSuffix(job.paymentCycle)}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        {job.contractType ? (
          <Badge tone={getContractTypeTone(job.contractType)}>
            {capitalize(removeDelimiters(job.contractType))}
          </Badge>
        ) : null}
        {job.locationType ? (
          <Badge tone={getLocationTypeTone(job.locationType)}>
            {capitalize(removeDelimiters(job.locationType))}
          </Badge>
        ) : null}
      </div>
    </Card>
  );
}
{
  /*
                Save Button
                <Button
              onClick={handleToggleSave}
              variant="ghost"
              size="icon"
              title={isSaved ? `Remove ${job.title} from saved jobs` : `Save ${job.title}`}
            >
              <Bookmark fill={isSaved ? "currentColor" : "none"} />
            </Button> */
}
