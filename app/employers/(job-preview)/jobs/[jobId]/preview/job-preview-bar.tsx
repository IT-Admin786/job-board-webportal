import { ArrowLeft } from "lucide-react";

import { JobStatusBadge } from "@/components/employer";
import { Logo } from "@/components/layout";
import { Button } from "@/components/ui";

import { PATHS } from "@/lib/constants";
import { JobStatusEnum } from "@/lib/types";
import { getEmployerJobDetailLink } from "@/lib/utils";

interface JobPreviewBarProps {
  jobId: string;
  status?: JobStatusEnum | null;
  isVerificationPending?: boolean;
}

export function JobPreviewBar({
  jobId,
  status,
  isVerificationPending,
}: JobPreviewBarProps) {
  const isPublished = status === JobStatusEnum.OPEN && !isVerificationPending;

  return (
    <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-4 py-3 md:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <Logo href={PATHS.EMPLOYER.DASHBOARD} />
        <span aria-hidden="true" className="h-6 w-px bg-border" />
        <h1 className="text-heading-sm font-bold text-foreground">
          Job Preview
        </h1>
        <JobStatusBadge
          status={status}
          isVerificationPending={isVerificationPending}
        />
      </div>

      <p className="text-body-sm text-muted-foreground">
        {isPublished
          ? "This is how candidates see your job."
          : isVerificationPending
            ? "Candidates can't see this job until we verify its school."
            : "Candidates can't see this job until it's published."}
      </p>

      <Button
        variant="secondary"
        size="sm"
        href={getEmployerJobDetailLink(jobId)}
        leadingIcon={<ArrowLeft className="size-4" />}
      >
        Back to Job
      </Button>
    </header>
  );
}
