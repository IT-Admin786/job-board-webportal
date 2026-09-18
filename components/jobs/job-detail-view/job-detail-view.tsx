import { ExternalLink, MapPin, Share2 } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";

import { Avatar, Badge, Button, Card } from "@/components/ui";

import { DateFormat, } from "@/lib/constants";
import type { JobDetailViewJob } from "@/lib/schemas/jobs";
import {
  capitalize,
  cn,
  formatMoneyRange,
  formatPayCycleSuffix,
  formatPostedLabel,
  getContractTypeTone,
  getJobApplyLink,
  getJobDetailLink,
  getLocationTypeTone,
  pluralize,
  removeDelimiters,
  safeDateFormat,
} from "@/lib/utils";

interface JobDetailViewProps {
  job: JobDetailViewJob;
}

export function JobDetailView({ job }: JobDetailViewProps) {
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
                {job.address ? (
                  <span aria-hidden="true">•</span>
                ) : null}
                <span>{formatPostedLabel(job.postedOn)}</span>
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-2">
            {/* <Button variant="secondary" size="sm" leadingIcon={<Bookmark size={16} />}>
              Save Job
            </Button> */}
            <Button variant="link" size="sm" leadingIcon={<Share2 size={16} />}>
              Share
            </Button>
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
              <p className="mt-3 text-body-md text-muted-foreground">
                {job.description}
              </p>
            </Card>
          ) : null}

          {job.responsibilities ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                Responsibilities
              </h2>
              <p className="mt-3 whitespace-pre-line text-body-md text-muted-foreground">
                {job.responsibilities}
              </p>
            </Card>
          ) : null}

          {job.requirements ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                Requirements
              </h2>
              <p className="mt-3 whitespace-pre-line text-body-md text-muted-foreground">
                {job.requirements}
              </p>
            </Card>
          ) : null}

          {job.preferredQualifications ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                Preferred Qualifications
              </h2>
              <p className="mt-3 whitespace-pre-line text-body-md text-muted-foreground">
                {job.preferredQualifications}
              </p>
            </Card>
          ) : null}

          {job.benefits ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                Benefits
              </h2>
              <p className="mt-3 whitespace-pre-line text-body-md text-muted-foreground">
                {job.benefits}
              </p>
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

          {job.school?.description ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                About {job.school.name}
              </h2>
              <p className="mt-3 text-body-md text-muted-foreground">
                {job.school.description}
              </p>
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
                {job.similarJobs.map((similar) => {
                  const similarSalaryLabel = similar.doNotDisclosePay
                    ? null
                    : formatMoneyRange(similar.minPay, similar.maxPay, true);

                  return (
                    <li key={similar.jobId} className="w-64 shrink-0">
                      <Link href={getJobDetailLink(similar.slug)} className="block h-full">
                        <Card interactive className="h-full">
                          <div className="flex items-center justify-between gap-2">
                            <Avatar name={similar.title} size={32} />
                            {similarSalaryLabel ? (
                              <span className="whitespace-nowrap text-body-sm font-semibold text-success-600">
                                {similarSalaryLabel}
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-2 text-body-md whitespace-normal font-semibold text-foreground">
                            {similar.title}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            {similar.contractType ? (
                              <Badge tone={getContractTypeTone(similar.contractType)}>
                                {capitalize(removeDelimiters(similar.contractType))}
                              </Badge>
                            ) : null}
                            {similar.locationType ? (
                              <Badge tone={getLocationTypeTone(similar.locationType)}>
                                {capitalize(removeDelimiters(similar.locationType))}
                              </Badge>
                            ) : null}
                          </div>
                        </Card>
                      </Link>
                    </li>
                  );
                })}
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
                {removeDelimiters(job.contractType)} position
              </p>
            ) : null}

            <dl className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
              {job.contractType ? (
                <div>
                  <dt className="text-body-sm text-muted-foreground">Employment Type</dt>
                  <dd className="text-body-md font-medium text-foreground">
                    {removeDelimiters(job.contractType)}
                  </dd>
                </div>
              ) : null}
              {job.locationType ? (
                <div>
                  <dt className="text-body-sm text-muted-foreground">Work Mode</dt>
                  <dd className="text-body-md font-medium text-foreground">
                    {removeDelimiters(job.locationType)}
                  </dd>
                </div>
              ) : null}
              {job.category ? (
                <div>
                  <dt className="text-body-sm text-muted-foreground">Category</dt>
                  <dd className="text-body-md font-medium text-foreground">
                    {job.category.name}
                  </dd>
                </div>
              ) : null}
              {job.expiresAt ? (
                <div>
                  <dt className="text-body-sm text-muted-foreground">Application Deadline</dt>
                  <dd className="text-body-md font-medium text-foreground">
                    {safeDateFormat(job.expiresAt, DateFormat.DATE)}
                  </dd>
                </div>
              ) : null}
            </dl>

            {job.school?.website && !job.school.description ? (
              <Link
                href={job.school.website as Route}
                className="mt-3 inline-block text-body-md font-medium text-primary hover:underline"
              >
                Visit school website →
              </Link>
            ) : null}

            <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
              {job.applyFromUrl ? (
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
            </div>

            <p className="mt-3 text-center text-body-sm text-muted-foreground">
              {pluralize({ length: job.applicantsCount, singular: "applicant", plural: "applicants", showCount: true })}
            </p>
          </Card>
        </aside>
      </div>
    </main>
  );
}
