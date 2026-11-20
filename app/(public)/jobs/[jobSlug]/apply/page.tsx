import { Suspense } from "react";

import { getJobDetail, getJobScreeningQuestions } from "@/lib/api";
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
  const screeningQuestionsPromise = responsePromise.then((response) =>
    response.data
      ? getJobScreeningQuestions(response.data.jobId)
      : { success: response.success, message: response.message },
  );

  return (
    <div className="flex items-center flex-col w-full gap-5">
      <Suspense fallback={<JobApplicationFormSkeleton />}>
        <JobApplicationForm
          jobResponsePromise={responsePromise}
          screeningQuestionsPromise={screeningQuestionsPromise}
        />
      </Suspense>
    </div>
  );
}
