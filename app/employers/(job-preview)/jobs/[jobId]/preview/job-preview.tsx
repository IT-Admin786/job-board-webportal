"use client";

import { useQuery } from "@tanstack/react-query";

import { JobDetailView, JobDetailViewSkeleton } from "@/components/jobs";
import { Card } from "@/components/ui";

import { getEmployerJobPreview } from "@/lib/api";
import { jobStatusSchema } from "@/lib/schemas";
import { isJobVerificationPending } from "@/lib/utils";
import { JobPreviewBar } from "./job-preview-bar";

interface JobPreviewProps {
  jobId: string;
}

export function JobPreview({ jobId }: JobPreviewProps) {
  const {
    data: job,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["employer-job-preview", jobId],
    queryFn: async () => {
      const response = await getEmployerJobPreview(jobId);

      if (!response.success || !response.data) {
        throw new Error(String(response.message));
      }

      return response.data;
    },
  });

  const status = jobStatusSchema.safeParse(job?.status).data;

  return (
    <>
      <JobPreviewBar
        jobId={jobId}
        status={status}
        isVerificationPending={isJobVerificationPending({
          status,
          school: job?.school,
        })}
      />

      {isPending && <JobDetailViewSkeleton />}

      {isError && (
        <main className="mx-auto w-full max-w-app p-6">
          <Card
            role="alert"
            raised
            className="text-center text-body-md text-muted-foreground"
          >
            This job couldn&apos;t be loaded. It may have been removed, or you
            may not have access to it.
          </Card>
        </main>
      )}

      {job && <JobDetailView job={job} isPreview />}
    </>
  );
}
