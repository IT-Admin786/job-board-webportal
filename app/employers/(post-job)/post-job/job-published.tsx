"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { format } from "date-fns";
import { Link2, Plus } from "lucide-react";

import { CopyButton, DetailRow, ShareDialog } from "@/components/common";
import { JobStatusBadge } from "@/components/employer";
import { Button, Card } from "@/components/ui";

import { DateFormat } from "@/lib/constants";
import { ApiEmployerJob } from "@/lib/schemas";
import { JobStatusEnum } from "@/lib/types";
import {
  getAbsoluteUrl,
  getEmployerJobApplicationsLink,
  getJobDetailLink,
  isJobVerificationPending,
} from "@/lib/utils";

interface JobPublishedProps {
  job: ApiEmployerJob;
  publishedAt: Date;
  message: string;
  companyName?: string | null;
  onPostAnother: () => void;
}

export function JobPublished({
  job,
  publishedAt,
  message,
  companyName,
  onPostAnother,
}: JobPublishedProps) {
  const listingPath = getJobDetailLink(job.slug);
  const listingUrl = getAbsoluteUrl(listingPath);
  const isVerificationPending = isJobVerificationPending({
    ...job,
    status: job.status ?? JobStatusEnum.OPEN,
  });

  return (
    <main className="flex flex-1 justify-center px-4 py-8 sm:py-16">
      <div
        role="status"
        className="flex w-full max-w-xl flex-col items-center gap-6"
      >
        <DotLottieReact
          key={isVerificationPending ? "pending" : "success"}
          src={
            isVerificationPending
              ? "/lottie/pending.json"
              : "/lottie/success.json"
          }
          autoplay
          loop
          aria-hidden="true"
          className="size-24"
        />
        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-heading-lg font-bold text-foreground">
            {isVerificationPending ? "Verification Pending" : "Job Posted"}
          </h1>
          <p className="text-caption text-muted-foreground">
            {isVerificationPending
              ? "Your job is saved. It will go live once our team verifies the school you added."
              : message}
          </p>
        </div>

        <Card raised className="flex w-full flex-col gap-4">
          <dl>
            <DetailRow label="Job Title" value={job.title} />
            {companyName && <DetailRow label="Company" value={companyName} />}
            <DetailRow
              label="Published"
              value={format(publishedAt, DateFormat.LONG_DATE)}
            />
            <DetailRow
              label="Status"
              value={
                <JobStatusBadge
                  status={job.status ?? JobStatusEnum.OPEN}
                  isVerificationPending={isVerificationPending}
                />
              }
            />
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-4">
            <span className="text-body-sm font-medium text-muted-foreground">
              Listing URL
            </span>
            <div className="flex items-center justify-between gap-2">
              <a
                href={listingPath}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-0 truncate text-body-sm font-medium text-primary hover:underline"
              >
                {listingUrl}
              </a>
              <CopyButton value={listingUrl} variant="ghost" size="sm" />
            </div>
          </div>
        </Card>

        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
          <Button href={listingPath}>View Job Listing</Button>
          <ShareDialog
            title={job.title}
            path={listingPath}
            dialogTitle="Share this job"
          >
            <Button
              variant="secondary"
              leadingIcon={<Link2 className="size-4" aria-hidden="true" />}
            >
              Share Job
            </Button>
          </ShareDialog>
          <Button
            variant="ghost"
            href={getEmployerJobApplicationsLink(job.jobId)}
          >
            Manage Applicants
          </Button>
          <Button
            variant="ghost"
            leadingIcon={<Plus className="size-4" aria-hidden="true" />}
            onClick={onPostAnother}
          >
            Post Another Job
          </Button>
        </div>
      </div>
    </main>
  );
}
