import { Suspense } from "react";

import { getJobDetail } from "@/lib/api";
import { JobApplicationForm } from "./job-application-form";
import { JobApplicationFormSkeleton } from "./job-application-form-skeleton";

type ApplyPageProps = {
  params: Promise<{
    jobSlug: string;
  }>;
};

export default async function ApplyPage({ params }: ApplyPageProps) {
  const { jobSlug } = await params;
  const responsePromise = getJobDetail(jobSlug);

  return (
    <div className="flex items-center flex-col w-full gap-5">
      <Suspense fallback={<JobApplicationFormSkeleton />}>
        <JobApplicationForm jobResponsePromise={responsePromise} />
      </Suspense>
    </div>
  );
}
