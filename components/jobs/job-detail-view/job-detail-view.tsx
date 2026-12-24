"use client";

import { CircleCheck, ExternalLink, MapPin, Share2 } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";

import { LocationMap, ShareDialog } from "@/components/common";
import { JobCard } from "@/components/jobs/job-card";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui";

import { DateFormat, PATHS } from "@/lib/constants";
import type { JobDetailViewJob } from "@/lib/schemas/jobs";
import {
  capitalize,
  cn,
  formatMoneyRange,
  formatPayCycleSuffix,
  formatPostedLabel,
  getAddressLabel,
  getJobApplyLink,
  getJobDetailLink,
  hasText,
  pluralize,
  removeDelimiters,
  renderHtml,
  safeDateFormat,
} from "@/lib/utils";

interface JobDetailViewProps {
  job: JobDetailViewJob;
  /** The employer's preview: sharing and applying are turned off. */
  isPreview?: boolean;
}

export function JobDetailView({ job, isPreview = false }: JobDetailViewProps) {
  const [longitude, latitude] = job.address?.location?.coordinates ?? [];

  return (
    <main className="flex min-h-screen flex-1 flex-col bg-background">
      <JobDetailHeader job={job} isPreview={isPreview} />

      <div className="mx-auto flex w-full max-w-app flex-col gap-6 p-6 lg:flex-row lg:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          {hasText(job.description) ? (
            <Card>
              <CardHeader className="mb-3">
                <CardTitle as="h2" size="md">
                  About the Role
                </CardTitle>
              </CardHeader>
              <CardContent className="rich-text text-muted-foreground">
                {renderHtml(job.description)}
              </CardContent>
            </Card>
          ) : null}

          {hasText(job.school?.description) && (
            <Card>
              <CardHeader className="mb-3">
                <CardTitle as="h2" size="md">
                  About {job.school.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="rich-text text-muted-foreground">
                {renderHtml(job.school.description)}
              </CardContent>
              {hasText(job.school.website) && (
                <Link
                  href={job.school.website as Route}
                  className="mt-3 inline-block text-body-md font-medium text-primary hover:underline"
                >
                  View company profile →
                </Link>
              )}
            </Card>
          )}

          {job.address != null && Boolean(latitude) && Boolean(longitude) && (
            <Card
              as="section"
              padded="md"
              raised
              aria-labelledby="job-location-heading"
            >
              <CardHeader className="mb-3">
                <CardTitle id="job-location-heading" as="h2" size="md">
                  Location
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <p className="text-muted-foreground">
                  {getAddressLabel(job.address)}
                </p>

                <LocationMap
                  latitude={latitude}
                  longitude={longitude}
                  ariaLabel={`Map of ${job.title} location`}
                />
              </CardContent>
            </Card>
          )}
        </div>

        <JobSummary job={job} isPreview={isPreview} />
      </div>

      {job.similarJobs.length > 0 && (
        <section
          aria-label="Similar jobs nearby"
          className="mx-auto flex w-full max-w-app flex-col gap-3 px-6 pb-6"
        >
          <h2 className="text-heading-sm font-semibold text-foreground">
            Similar Jobs Nearby
          </h2>
          <ul
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2"
            role="list"
          >
            {job.similarJobs.map((similar) => (
              <li key={similar.jobId} className="w-64 shrink-0 snap-start">
                <JobCard job={similar} variant="compact" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

function JobDetailHeader({ job, isPreview }: Required<JobDetailViewProps>) {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex w-full max-w-app flex-col gap-4 px-6 py-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <Avatar
            name={job.school?.name ?? job.title}
            imageUrl={job.school?.logoUrl ?? undefined}
            size={64}
          />
          <div className="flex min-w-0 flex-col gap-1">
            <h1 className="text-heading-lg font-bold text-foreground">
              {job.title}
            </h1>
            {hasText(job.school?.name) ? (
              <span className="flex items-center gap-2">
                <span className="text-heading-sm font-medium text-foreground">
                  {job.school.name}
                </span>
                {job.urgentlyNeeded === true ? (
                  <Badge tone="warning">Urgently Hiring</Badge>
                ) : null}
              </span>
            ) : null}
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted-foreground">
              {job.address != null ? (
                <span className="inline-flex items-center gap-1">
                  <MapPin size={16} />
                  {job.address.city}, {job.address.stateCode}
                </span>
              ) : null}
              {job.address != null ? <span aria-hidden="true">•</span> : null}
              <span>{formatPostedLabel(job.postedOn)}</span>
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          {/* <Button variant="secondary" size="sm" leadingIcon={<Bookmark size={16} />}>
              Save Job
            </Button> */}
          {!isPreview && (
            <ShareDialog
              title={job.title}
              path={getJobDetailLink(job.slug)}
              dialogTitle="Share this job"
            >
              <Button
                variant="link"
                size="sm"
                leadingIcon={<Share2 size={16} />}
              >
                Share
              </Button>
            </ShareDialog>
          )}
        </div>
      </div>
    </header>
  );
}

function getSalaryLabel(job: JobDetailViewJob) {
  const hasSalary =
    job.doNotDisclosePay !== true &&
    (Boolean(job.minPay) || Boolean(job.maxPay));

  return hasSalary
    ? formatMoneyRange(job.minPay ?? 0, job.maxPay ?? 0, true)
    : null;
}

function JobSummary({ job, isPreview }: Required<JobDetailViewProps>) {
  const salaryLabel = getSalaryLabel(job);

  return (
    <aside
      aria-label="Job summary"
      className="w-full lg:sticky lg:top-header lg:w-sm lg:shrink-0"
    >
      <Card>
        {salaryLabel !== null ? (
          <p className="text-heading-lg font-bold text-success-600">
            {salaryLabel}
            <span className="text-body-md font-medium text-muted-foreground">
              {formatPayCycleSuffix(job.paymentCycle)}
            </span>
          </p>
        ) : null}
        {job.contractType != null ? (
          <p className="text-body-sm text-muted-foreground">
            {capitalize(removeDelimiters(job.contractType))} position
          </p>
        ) : null}

        <dl
          className={cn("flex flex-col gap-3 mt-4 border-t border-border pt-4")}
        >
          {job.contractType != null ? (
            <div>
              <dt className="text-body-sm text-muted-foreground">
                Employment Type
              </dt>
              <dd className="text-body-md font-medium text-foreground">
                {capitalize(removeDelimiters(job.contractType))}
              </dd>
            </div>
          ) : null}
          {job.locationType != null ? (
            <div>
              <dt className="text-body-sm text-muted-foreground">Work Mode</dt>
              <dd className="text-body-md font-medium text-foreground">
                {capitalize(removeDelimiters(job.locationType))}
              </dd>
            </div>
          ) : null}
          {job.category != null ? (
            <div>
              <dt className="text-body-sm text-muted-foreground">Category</dt>
              <dd className="text-body-md font-medium text-foreground">
                {job.category.name}
              </dd>
            </div>
          ) : null}
          {hasText(job.expiresAt) ? (
            <div>
              <dt className="text-body-sm text-muted-foreground">
                Application Deadline
              </dt>
              <dd className="text-body-md font-medium text-foreground">
                {safeDateFormat(job.expiresAt, DateFormat.DATE)}
              </dd>
            </div>
          ) : null}
        </dl>

        {hasText(job.school?.website) && !hasText(job.description) ? (
          <Link
            href={job.school.website as Route}
            className="mt-3 inline-block text-body-md font-medium text-primary hover:underline"
          >
            Visit school website →
          </Link>
        ) : null}

        <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
          <JobApplyActions job={job} isPreview={isPreview} />
        </div>

        <p className="mt-3 text-center text-body-sm text-muted-foreground">
          {pluralize({
            length: job.applicantsCount,
            singular: "applicant",
            plural: "applicants",
            empty: "No applicants yet",
            showCount: true,
          })}
        </p>
      </Card>
    </aside>
  );
}

function JobApplyActions({ job, isPreview }: Required<JobDetailViewProps>) {
  if (isPreview) {
    return (
      <Button fullWidth disabled title="Disabled in preview">
        Apply Now
      </Button>
    );
  }

  if (job.isApplied === true) {
    return (
      <>
        <Button
          fullWidth
          disabled
          title="You have already applied to this job"
          leadingIcon={<CircleCheck size={16} />}
        >
          Applied
        </Button>
        <Button
          variant="secondary"
          fullWidth
          href={PATHS.CANDIDATE.APPLICATIONS}
        >
          View Status
        </Button>
      </>
    );
  }

  if (hasText(job.applyFromUrl)) {
    return (
      <Button
        fullWidth
        leadingIcon={<ExternalLink size={16} />}
        href={job.applyFromUrl as Route}
      >
        Apply Now
      </Button>
    );
  }

  return (
    <Button fullWidth href={getJobApplyLink(job.slug)}>
      Apply Now
    </Button>
  );
}
