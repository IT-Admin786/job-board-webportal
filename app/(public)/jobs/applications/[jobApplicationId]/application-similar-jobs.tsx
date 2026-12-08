import { CandidateSimilarJobItem } from "@/components/candidate";
import { Card, Skeleton } from "@/components/ui";

import { SIMILAR_JOBS_LIMIT } from "@/lib/constants";
import type { ApiCandidateSimilarJob } from "@/lib/schemas";

interface ApplicationSimilarJobsProps {
  jobs: ApiCandidateSimilarJob[];
  isLoading: boolean;
}

export function ApplicationSimilarJobs({
  jobs,
  isLoading,
}: ApplicationSimilarJobsProps) {
  if (!isLoading && jobs.length === 0) return null;

  return (
    <Card
      as="section"
      padded="md"
      aria-labelledby="similar-jobs-heading"
      className="flex flex-col gap-4"
    >
      <h2
        id="similar-jobs-heading"
        className="text-heading-sm font-semibold text-foreground"
      >
        Similar Jobs
      </h2>
      {isLoading ? (
        <div aria-hidden="true" className="flex flex-col gap-4">
          {Array.from({ length: SIMILAR_JOBS_LIMIT }, (_, index) => (
            <div key={index} className="flex flex-col gap-2">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-3 w-32" />
            </div>
          ))}
        </div>
      ) : (
        <ul className="flex flex-col" role="list">
          {jobs.map((job) => (
            <CandidateSimilarJobItem key={job.jobId} job={job} />
          ))}
        </ul>
      )}
    </Card>
  );
}
