"use client";

import {
  Bookmark,
  BookmarkCheck,
  Check,
  ExternalLink,
  MapPin,
} from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { Fragment } from "react";

import { MapPlaceholder } from "@/components/common";
import { JobCard } from "@/components/jobs/job-card";
import { Avatar, Badge, Button, Card } from "@/components/ui";

import { LOCATION_TYPE_LABELS, LOCATION_TYPE_TONE } from "@/lib/constants";
import { JobDetail } from "@/lib/types";

interface JobDetailScreenProps {
  job: JobDetail;
  /** Intended destination for the "Apply Now" control (no navigation here). */
  applyHref?: string;
  onToggleSave?: (_jobId: string) => void;
  onApply?: (_jobId: string) => void;
  onShare?: (_jobId: string) => void;
}

export function JobDetailScreen({
  job,
  applyHref = `/jobs/${job.id}/apply`,
  onToggleSave,
  onApply,
  onShare,
}: JobDetailScreenProps) {
  return (
    <main className="flex min-h-screen flex-1 flex-col bg-background">
      <nav aria-label="Breadcrumb" className="border-b border-border bg-card">
        <ol className="mx-auto flex w-full max-w-app flex-wrap items-center gap-2 px-6 py-3 text-body-sm text-muted-foreground">
          {job.breadcrumb.map((crumb, index) => {
            const isLast = index === job.breadcrumb.length - 1;
            return (
              <Fragment key={crumb.label}>
                <li>
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href as Route}
                      className="hover:text-foreground"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? "page" : undefined}
                      className={
                        isLast ? "font-medium text-foreground" : undefined
                      }
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
                {isLast ? null : <li aria-hidden="true">/</li>}
              </Fragment>
            );
          })}
        </ol>
      </nav>

      <header className="border-b border-border bg-card">
        <div className="mx-auto flex w-full max-w-app flex-col gap-4 px-6 py-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <Avatar
              name={job.companyName}
              imageUrl={job.companyLogoUrl}
              size={64}
            />
            <div className="flex min-w-0 flex-col gap-1">
              <h1 className="text-heading-lg font-bold text-foreground">
                {job.title}
              </h1>
              <div className="flex items-center gap-2">
                <span className="text-heading-sm font-medium text-foreground">
                  {job.companyName}
                </span>
                {job.isCompanyVerified ? (
                  <Badge
                    tone="info"
                    icon={<Check size={14} />}
                    className="text-label-sm"
                  >
                    Verified
                  </Badge>
                ) : null}
              </div>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={16} />
                  {job.location.city}, {job.location.region}
                </span>
                {job.location.distanceLabel ? (
                  <>
                    <span aria-hidden="true">•</span>
                    <span>{job.location.distanceLabel}</span>
                  </>
                ) : null}
                <span aria-hidden="true">•</span>
                <span>{job.postedLabel}</span>
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              leadingIcon={
                job.isSaved ? (
                  <BookmarkCheck size={16} />
                ) : (
                  <Bookmark size={16} />
                )
              }
              onClick={() => onToggleSave?.(job.id)}
            >
              {job.isSaved ? "Saved" : "Save Job"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              leadingIcon={<ExternalLink size={16} />}
              onClick={() => onShare?.(job.id)}
            >
              Share
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-app flex-col gap-6 p-6 lg:flex-row lg:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <Card>
            <h2 className="text-heading-sm font-semibold text-foreground">
              About the Role
            </h2>
            {job.about.map((paragraph, index) => (
              <p
                key={index}
                className="mt-3 text-body-md text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </Card>

          <Card>
            <h2 className="text-heading-sm font-semibold text-foreground">
              Responsibilities
            </h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-body-md text-muted-foreground">
              {job.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="text-heading-sm font-semibold text-foreground">
              Requirements
            </h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-body-md text-muted-foreground">
              {job.requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>

          {job.preferredQualifications.length > 0 ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                Preferred Qualifications
              </h2>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-body-md text-muted-foreground">
                {job.preferredQualifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card>
          ) : null}

          {job.benefits.length > 0 ? (
            <Card>
              <h2 className="text-heading-sm font-semibold text-foreground">
                Benefits
              </h2>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {job.benefits.map((item) => (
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

          <Card>
            <h2 className="text-heading-sm font-semibold text-foreground">
              Work Schedule
            </h2>
            <p className="mt-3 text-body-md text-muted-foreground">
              {job.workSchedule}
            </p>
          </Card>

          <Card>
            <h2 className="text-heading-sm font-semibold text-foreground">
              Workplace &amp; Location
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Badge tone={LOCATION_TYPE_TONE[job.workMode]}>
                {LOCATION_TYPE_LABELS[job.workMode]}
              </Badge>
              <span className="text-body-md text-muted-foreground">
                {job.workplaceSummary}
              </span>
            </div>
            <div className="mt-4">
              <MapPlaceholder
                markers={
                  job.location.mapX != null && job.location.mapY != null
                    ? [
                        {
                          id: job.id,
                          label: job.location.city,
                          x: job.location.mapX,
                          y: job.location.mapY,
                          jobTitle: job.title,
                          companyName: job.companyName,
                          salaryLabel: job.salaryHeadline,
                          detailHref: `/jobs/${job.id}`,
                        },
                      ]
                    : []
                }
              />
            </div>
          </Card>

          <Card>
            <h2 className="text-heading-sm font-semibold text-foreground">
              About {job.companyName}
            </h2>
            <p className="mt-3 text-body-md text-muted-foreground">
              {job.aboutCompany}
            </p>
            {job.companyProfileHref ? (
              <Link
                href={job.companyProfileHref as Route}
                className="mt-3 inline-block text-body-md font-medium text-primary hover:underline"
              >
                View company profile →
              </Link>
            ) : null}
          </Card>

          {job.similarJobs.length > 0 ? (
            <section
              aria-label="Similar jobs nearby"
              className="flex flex-col gap-3"
            >
              <h2 className="text-heading-sm font-semibold text-foreground">
                Similar Jobs Nearby
              </h2>
              <ul className="flex flex-col gap-3" role="list">
                {job.similarJobs.map((similar) => (
                  <li key={similar.jobId}>
                    <JobCard
                      job={similar}
                      onToggleSave={() => undefined}
                      onOpenExternal={() => undefined}
                    />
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
            <p className="text-heading-lg font-bold text-foreground">
              {job.salaryHeadline}
            </p>
            <p className="text-body-sm text-muted-foreground">
              {job.salaryCaption}
            </p>

            <dl className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
              {job.sidebarFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center justify-between gap-2"
                >
                  <dt className="text-muted-foreground">{fact.label}</dt>
                  <dd className="font-medium text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex flex-col gap-2">
              <Button
                href={applyHref as Route}
                fullWidth
                onClick={() => onApply?.(job.id)}
              >
                Apply Now
              </Button>
              <Button
                variant="secondary"
                fullWidth
                leadingIcon={
                  job.isSaved ? (
                    <BookmarkCheck size={16} />
                  ) : (
                    <Bookmark size={16} />
                  )
                }
                onClick={() => onToggleSave?.(job.id)}
              >
                {job.isSaved ? "Saved" : "Save Job"}
              </Button>
            </div>

            <p className="mt-4 text-body-sm text-muted-foreground">
              {job.applicantsLabel}
            </p>
          </Card>
        </aside>
      </div>
    </main>
  );
}
