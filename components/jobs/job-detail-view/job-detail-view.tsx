import { Check, ExternalLink, MapPin } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";

import { JobCard } from "@/components/jobs/job-card";
import { Avatar, Badge, Button, Card } from "@/components/ui";

import type { ApiJobDetail } from "@/lib/schemas/jobs";
import {
  formatMoneyRange,
  formatPostedLabel,
  getJobApplyLink,
  removeDelimiters,
} from "@/lib/utils";

interface JobDetailViewProps {
  job: ApiJobDetail;
}

/** Splits a newline-delimited text column (e.g. responsibilities, benefits) into list items. */
function toLines(value?: string | null): string[] {
  return (value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function JobDetailView({ job }: JobDetailViewProps) {
  const hasSalary = !job.doNotDisclosePay && Boolean(job.minPay || job.maxPay);
  const salaryLabel = hasSalary
    ? formatMoneyRange(job.minPay ?? 0, job.maxPay ?? 0, true)
    : null;

  const responsibilities = toLines(job.responsibilities);
  const requirements = toLines(job.requirements);
  const benefits = toLines(job.benefits);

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
                <span className="text-heading-sm font-medium text-foreground">
                  {job.school.name}
                </span>
              ) : null}
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted-foreground">
                {job.address ? (
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={16} />
                    {job.address.city}, {job.address.stateCode}
                  </span>
                ) : null}
                {job.address ? (
                  <span aria-hidden="true">•</span>
                ) : null}
                <span>{formatPostedLabel(job.postedOn)}</span>
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {job.applyFromUrl ? (
              <Button
                variant="secondary"
                size="sm"
                leadingIcon={<ExternalLink size={16} />}
                href={job.applyFromUrl as Route}
              >
                Apply Now
              </Button>
            ) : (
              <Button variant="secondary" size="sm" href={getJobApplyLink(job.slug)}>
                Apply Now
              </Button>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-app flex-col gap-6 p-6 lg:flex-row lg:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <Card>
            <div className="flex flex-wrap items-center gap-2">
              {job.category ? (
                <Badge tone="info">{job.category.name}</Badge>
              ) : null}
              {job.contractType ? (
                <Badge tone="neutral">{removeDelimiters(job.contractType)}</Badge>
              ) : null}
              {job.locationType ? (
                <Badge>{removeDelimiters(job.locationType)}</Badge>
              ) : null}
            </div>
            {salaryLabel ? (
              <p className="mt-3 text-heading-sm font-semibold text-success-subtle-foreground">
                {salaryLabel}
              </p>
            ) : null}
          </Card>

          {job.description ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                About the Role
              </h2>
              <p className="mt-3 text-body-md text-muted-foreground">
                {job.description}
              </p>
            </Card>
          ) : null}

          {responsibilities.length > 0 ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                Responsibilities
              </h2>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-body-md text-muted-foreground">
                {responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card>
          ) : null}

          {requirements.length > 0 ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                Requirements
              </h2>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-body-md text-muted-foreground">
                {requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card>
          ) : null}

          {benefits.length > 0 ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                Benefits
              </h2>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {benefits.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-body-md text-foreground"
                  >
                    <Check size={16} className="shrink-0 text-success" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}

          {job.workSchedule ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                Work Schedule
              </h2>
              <p className="mt-3 whitespace-pre-line text-body-md text-muted-foreground">
                {job.workSchedule}
              </p>
            </Card>
          ) : null}

          {job.similarJobs.length > 0 ? (
            <section
              aria-label="Similar jobs nearby"
              className="flex flex-col gap-3"
            >
              <h2 className="text-heading-sm font-semibold text-foreground">
                Similar Jobs
              </h2>
              <ul className="flex flex-col gap-3" role="list">
                {job.similarJobs.map((similar) => (
                  <li key={similar.jobId}>
                    <JobCard job={similar} />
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
              <p className="text-heading-lg font-bold text-foreground">
                {salaryLabel}
              </p>
            ) : null}
            <p className="text-body-sm text-muted-foreground">
              {job.applicantsCount} applicant{job.applicantsCount === 1 ? "" : "s"}
            </p>

            {job.school?.website ? (
              <Link
                href={job.school.website as Route}
                className="mt-3 inline-block text-body-md font-medium text-primary hover:underline"
              >
                Visit school website →
              </Link>
            ) : null}
          </Card>
        </aside>
      </div>
    </main>
  );
}
