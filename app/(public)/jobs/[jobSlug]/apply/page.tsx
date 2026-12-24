import { cookies } from "next/headers";
import { Suspense } from "react";

import {
  getJobApplicationAutofillOnServer,
  getJobDetail,
  getJobScreeningQuestions,
} from "@/lib/api";
import { AUTH_COOKIE_NAMES } from "@/lib/constants";
import { JobApplicationForm } from "./job-application-form";
import { JobApplicationFormSkeleton } from "./job-application-form-skeleton";

type ApplyPageProps = {
  params: Promise<{
    jobSlug: string;
  }>;
};

export default async function ApplyPage({ params }: ApplyPageProps) {
  const [{ jobSlug }, cookieStore] = await Promise.all([params, cookies()]);
  const responsePromise = getJobDetail(jobSlug);
  const screeningQuestionsPromise = responsePromise.then((response) =>
    response.data != null
      ? getJobScreeningQuestions(response.data.jobId)
      : { success: response.success, message: response.message },
  );
  const autofillPromise = AUTH_COOKIE_NAMES.some((name) =>
    cookieStore.has(name),
  )
    ? getJobApplicationAutofillOnServer()
    : null;

  return (
    <div className="flex items-center flex-col w-full gap-5">
      <Suspense fallback={<JobApplicationFormSkeleton />}>
        <JobApplicationForm
          jobResponsePromise={responsePromise}
          screeningQuestionsPromise={screeningQuestionsPromise}
          autofillPromise={autofillPromise}
        />
      </Suspense>
    </div>
  );
}
