"use client";

import { ExternalLink, MapPin, Share2 } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";

import { ShareDialog } from "@/components/common";
import { LinkedinIcon } from "@/components/icons";
import { JobCard } from "@/components/jobs/job-card";
import { Avatar, Badge, Button, Card } from "@/components/ui";

import { DateFormat } from "@/lib/constants";
import type { JobDetailViewJob } from "@/lib/schemas/jobs";
import {
  capitalize,
  cn,
  formatMoneyRange,
  formatPayCycleSuffix,
  formatPostedLabel,
  getJobApplyLink,
  getJobDetailLink,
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
  const hasSalary = !job.doNotDisclosePay && Boolean(job.minPay || job.maxPay);
  const salaryLabel = hasSalary
    ? formatMoneyRange(job.minPay ?? 0, job.maxPay ?? 0, true)
    : null;

  return (
    <main className="flex min-h-screen flex-1 flex-col bg-background">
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
              {job.school?.name ? (
                <span className="flex items-center gap-2">
                  <span className="text-heading-sm font-medium text-foreground">
                    {job.school.name}
                  </span>
                  {job.urgentlyNeeded ? (
                    <Badge tone="warning">Urgently Hiring</Badge>
                  ) : null}
                </span>
              ) : null}
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted-foreground">
                {job.address ? (
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={16} />
                    {job.address.city}, {job.address.stateCode}
                  </span>
                ) : null}
                {job.address ? <span aria-hidden="true">•</span> : null}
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

      <div className="mx-auto flex w-full max-w-app flex-col gap-6 p-6 lg:flex-row lg:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          {job.description ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                About the Role
              </h2>
              <div className="rich-text mt-3 text-body-md text-muted-foreground">
                {renderHtml(job.description)}
              </div>
            </Card>
          ) : null}

          {job.responsibilities ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                Responsibilities
              </h2>
              <div className="rich-text mt-3 text-body-md text-muted-foreground">
                {renderHtml(job.responsibilities)}
              </div>
            </Card>
          ) : null}

          {job.requirements ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                Requirements
              </h2>
              <div className="rich-text mt-3 text-body-md text-muted-foreground">
                {renderHtml(job.requirements)}
              </div>
            </Card>
          ) : null}

          {job.preferredQualifications ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                Preferred Qualifications
              </h2>
              <div className="rich-text mt-3 text-body-md text-muted-foreground">
                {renderHtml(job.preferredQualifications)}
              </div>
            </Card>
          ) : null}

          {job.benefits ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                Benefits
              </h2>
              <div className="rich-text mt-3 text-body-md text-muted-foreground">
                {renderHtml(job.benefits)}
              </div>
            </Card>
          ) : null}

          {job.workSchedule ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                Work Schedule
              </h2>
              <div className="rich-text mt-3 text-body-md text-muted-foreground">
                {renderHtml(job.workSchedule)}
              </div>
            </Card>
          ) : null}

          {job.school && job.school?.description ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                About {job.school.name}
              </h2>
              <div className="rich-text mt-3 text-body-md text-muted-foreground">
                {renderHtml(job.school?.description)}
              </div>
              {job.school.website ? (
                <Link
                  href={job.school.website as Route}
                  className="mt-3 inline-block text-body-md font-medium text-primary hover:underline"
                >
                  View company profile →
                </Link>
              ) : null}
            </Card>
          ) : null}

          {job.similarJobs.length > 0 ? (
            <section
              aria-label="Similar jobs nearby"
              className="flex flex-col gap-3"
            >
              <h2 className="text-heading-sm font-semibold text-foreground">
                Similar Jobs Nearby
              </h2>
              <ul
                className={cn(
                  "flex gap-3",
                  job.similarJobs.length > 3 && "overflow-x-auto pb-2",
                )}
                role="list"
              >
                {job.similarJobs.map((similar) => (
                  <li key={similar.jobId} className="w-64 shrink-0">
                    <JobCard job={similar} variant="compact" />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside
          aria-label="Job summary"
          className="w-full lg:sticky lg:top-header lg:w-sm lg:shrink-0"
        >
          <Card>
            {salaryLabel ? (
              <p className="text-heading-lg font-bold text-success-600">
                {salaryLabel}
                <span className="text-body-md font-medium text-muted-foreground">
                  {formatPayCycleSuffix(job.paymentCycle)}
                </span>
              </p>
            ) : null}
            {job.contractType ? (
              <p className="text-body-sm text-muted-foreground">
                {capitalize(removeDelimiters(job.contractType))} position
              </p>
            ) : null}

            <dl
              className={cn(
                "flex flex-col gap-3 mt-4 border-t border-border pt-4",
              )}
            >
              {job.contractType ? (
                <div>
                  <dt className="text-body-sm text-muted-foreground">
                    Employment Type
                  </dt>
                  <dd className="text-body-md font-medium text-foreground">
                    {capitalize(removeDelimiters(job.contractType))}
                  </dd>
                </div>
              ) : null}
              {job.locationType ? (
                <div>
                  <dt className="text-body-sm text-muted-foreground">
                    Work Mode
                  </dt>
                  <dd className="text-body-md font-medium text-foreground">
                    {capitalize(removeDelimiters(job.locationType))}
                  </dd>
                </div>
              ) : null}
              {job.category ? (
                <div>
                  <dt className="text-body-sm text-muted-foreground">
                    Category
                  </dt>
                  <dd className="text-body-md font-medium text-foreground">
                    {job.category.name}
                  </dd>
                </div>
              ) : null}
              {job.expiresAt ? (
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

            {job.school?.website && !job.description ? (
              <Link
                href={job.school.website as Route}
                className="mt-3 inline-block text-body-md font-medium text-primary hover:underline"
              >
                Visit school website →
              </Link>
            ) : null}

            <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
              {isPreview ? (
                <Button fullWidth disabled title="Disabled in preview">
                  Apply Now
                </Button>
              ) : job.applyFromUrl ? (
                <Button
                  fullWidth
                  leadingIcon={<ExternalLink size={16} />}
                  href={job.applyFromUrl as Route}
                >
                  Apply Now
                </Button>
              ) : (
                <Button fullWidth href={getJobApplyLink(job.slug)}>
                  Apply Now
                </Button>
              )}
              <Button
                variant="secondary"
                fullWidth
                disabled
                title="Coming soon"
                leadingIcon={<LinkedinIcon size={16} />}
              >
                Apply With LinkedIn (Coming Soon)
              </Button>
            </div>

            <p className="mt-3 text-center text-body-sm text-muted-foreground">
              {pluralize({
                length: job.applicantsCount,
                singular: "applicant",
                plural: "applicants",
                showCount: true,
              })}
            </p>
          </Card>
        </aside>
      </div>
    </main>
  );
}
