import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { format, isValid, parseISO } from "date-fns";

import { DetailRow } from "@/components/common";
import { JobCard } from "@/components/jobs";
import { Button, Card, CardHeader } from "@/components/ui";

import { DateFormat, FALLBACK_VALUE, PATHS } from "@/lib/constants";
import { ApiJob } from "@/lib/schemas";
import {
  getCandidateApplicationDetailLink,
  isNonEmptyString,
} from "@/lib/utils";

interface ApplicationConfirmationProps {
  applicationId: string;
  appliedAt?: string | null;
  jobTitle: string;
  company?: string | null;
  similarJobs: ApiJob[];
}

export function ApplicationConfirmation({
  applicationId,
  appliedAt,
  jobTitle,
  company,
  similarJobs,
}: ApplicationConfirmationProps) {
  const appliedDate = isNonEmptyString(appliedAt) ? parseISO(appliedAt) : null;

  return (
    <main className="flex flex-col lg:flex-row lg:items-stretch justify-center items-center w-full max-w-content mx-auto gap-8 py-8 px-2">
      <Card
        className="flex flex-col gap-4 justify-center items-center p-2 w-full lg:w-4/10 lg:p-12"
        role="status"
      >
        <DotLottieReact
          src="/lottie/success.json"
          loop
          autoplay
          aria-hidden="true"
          className="size-20"
        />
        <h1 className="text-heading-lg font-bold text-foreground">
          Application Submitted!
        </h1>
        <p className="text-center text-sm">
          Your application for {jobTitle}
          {isNonEmptyString(company) && ` at ${company}`} has been received
        </p>
        <Card className="w-full">
          <dl>
            <DetailRow label="Position" value={jobTitle} variant="bold" />
            {isNonEmptyString(company) && (
              <DetailRow label="Company" value={company} />
            )}
            <DetailRow
              label="Submitted"
              value={
                appliedDate !== null && isValid(appliedDate)
                  ? format(appliedDate, DateFormat.LONG_DATE)
                  : FALLBACK_VALUE
              }
            />
            <DetailRow
              label="Reference"
              value={
                isNonEmptyString(applicationId) ? applicationId : FALLBACK_VALUE
              }
              variant="link"
            />
          </dl>
        </Card>
        <div className="flex flex-col gap-3 w-full">
          <Button
            variant="primary"
            href={getCandidateApplicationDetailLink(applicationId)}
          >
            View Application Status
          </Button>
          <Button variant="ghost" href={PATHS.JOBS.LIST}>
            Return to Job Search
          </Button>
        </div>
      </Card>
      {similarJobs.length > 0 && (
        <section
          aria-labelledby="similar-jobs-heading"
          className="w-full lg:w-1/4 flex flex-col gap-6 justify-items-start"
        >
          <CardHeader id="similar-jobs-heading">
            Similar Jobs for You
          </CardHeader>
          <ul
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
            role="list"
          >
            {similarJobs.map((similarJob) => (
              <li
                key={similarJob.jobId}
                className="w-64 shrink-0 snap-start lg:w-auto"
              >
                <JobCard job={similarJob} variant="compact" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
