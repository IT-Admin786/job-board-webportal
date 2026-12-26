import { DotLottieReact } from "@lottiefiles/dotlottie-react";

import { Button, Card, CardHeader } from "@/components/ui";

import { PATHS } from "@/lib/constants";
import { hasText } from "@/lib/utils";

interface ApplicationAlreadyAppliedProps {
  jobTitle: string;
  company?: string | null;
}

export function ApplicationAlreadyApplied({
  jobTitle,
  company,
}: ApplicationAlreadyAppliedProps) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col px-4 py-8">
      <Card className="flex flex-col gap-6">
        <CardHeader className="flex flex-col items-center gap-2 text-center">
          <DotLottieReact
            src="/lottie/success.json"
            loop
            autoplay
            aria-hidden="true"
            className="size-20"
          />
          <h1 className="text-heading-lg font-bold text-foreground">
            You have already applied to this job
          </h1>
          <p className="text-body-md font-normal text-muted-foreground">
            Your application for{" "}
            <span className="font-semibold">{jobTitle}</span>
            {hasText(company) && ` at ${company}`} has been submitted. You can
            follow its progress from your applications.
          </p>
        </CardHeader>

        <div className="flex flex-col gap-3">
          <Button fullWidth href={PATHS.CANDIDATE.APPLICATIONS}>
            View Status
          </Button>
          <Button variant="ghost" fullWidth href={PATHS.JOBS.LIST}>
            Return to Job Search
          </Button>
        </div>
      </Card>
    </main>
  );
}
