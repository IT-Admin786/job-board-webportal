"use client";

import { ExternalLink, MapPin, Pencil, ScanEye, Users } from "lucide-react";
import Link from "next/link";

import { ActionMenu } from "@/components/common";
import { JobStatusBadge } from "@/components/employer";
import { Badge, Button, Card } from "@/components/ui";

import { ApiEmployerJobDetail } from "@/lib/schemas";
import { ActionOption, JobStatusEnum } from "@/lib/types";
import {
  capitalize,
  formatPostedLabel,
  getContractTypeTone,
  getEmployerEditJobLink,
  getEmployerJobApplicationsLink,
  getEmployerJobPreviewLink,
  getJobDetailLink,
  getLocationTypeTone,
  isJobLive,
  isJobVerificationPending,
  removeDelimiters,
} from "@/lib/utils";

interface JobDetailHeaderProps {
  job: ApiEmployerJobDetail;
  actions: ActionOption[];
}

export function JobDetailHeader({ job, actions }: JobDetailHeaderProps) {
  const location = [job.address?.city, job.address?.stateCode]
    .filter(Boolean)
    .join(", ");

  // A job candidates can see opens live; otherwise the preview.
  const isLive = isJobLive(job);

  return (
    <Card
      as="header"
      raised
      className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
    >
      <div className="flex min-w-0 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-heading-lg font-bold text-foreground">
            {job.title}
          </h1>
          {job.urgentlyNeeded && <Badge tone="warning">Urgently Hiring</Badge>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <JobStatusBadge
            status={job.status}
            isVerificationPending={isJobVerificationPending(job)}
          />
          {job.contractType && (
            <Badge tone={getContractTypeTone(job.contractType)}>
              {capitalize(removeDelimiters(job.contractType))}
            </Badge>
          )}
          {job.locationType && (
            <Badge tone={getLocationTypeTone(job.locationType)}>
              {capitalize(removeDelimiters(job.locationType))}
            </Badge>
          )}
        </div>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-body-sm text-muted-foreground">
          {location && (
            <>
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-4" aria-hidden="true" />
                {location}
              </span>
              <span aria-hidden="true">•</span>
            </>
          )}
          <span>{formatPostedLabel(job.postedOn)}</span>
        </p>
      </div>

      <div className="flex shrink-0 flex-col gap-3">
        {job.status === JobStatusEnum.PENDING && (
          <Link
            href={getEmployerEditJobLink(job.jobId)}
            className="inline-flex items-center gap-1 self-end text-body-sm font-medium text-primary hover:underline"
          >
            <Pencil className="size-3.5" aria-hidden="true" />
            Edit
          </Link>
        )}
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            href={
              isLive
                ? getJobDetailLink(job.slug)
                : getEmployerJobPreviewLink(job.jobId)
            }
            leadingIcon={
              isLive ? (
                <ExternalLink className="size-4" />
              ) : (
                <ScanEye className="size-4" />
              )
            }
          >
            {isLive ? "View Live Job" : "Preview"}
          </Button>
          <Button
            size="sm"
            href={getEmployerJobApplicationsLink(job.jobId)}
            leadingIcon={<Users className="size-4" />}
          >
            View Applicants
          </Button>
          {actions.length > 0 && (
            <ActionMenu
              options={actions}
              ariaLabel={`More actions for ${job.title}`}
            />
          )}
        </div>
      </div>
    </Card>
  );
}
