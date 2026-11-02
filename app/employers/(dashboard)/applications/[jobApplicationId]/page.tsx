import { ChevronRight } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

import { PATHS, SAMPLE_EMPLOYER_APPLICATION_DETAIL } from "@/lib/constants";
import { getFullName } from "@/lib/utils";
import { ActivityHistory } from "./activity-history";
import { ApplicationActions } from "./application-actions";
import { ApplicationHeader } from "./application-header";
import { ApplicationResume } from "./application-resume";
import { MatchScore } from "./match-score";
import { ScreeningQuestions } from "./screening-questions";
import { TeamNotes } from "./team-notes";

interface ApplicationDetailPageProps {
  params: Promise<{ jobApplicationId: string }>;
}

export const metadata: Metadata = { title: "Application" };

export default async function Page({ params }: ApplicationDetailPageProps) {
  const { jobApplicationId } = await params;
  const application = {
    ...SAMPLE_EMPLOYER_APPLICATION_DETAIL,
    jobApplicationId,
  };
  const fullName = getFullName(application.firstName, application.lastName);

  return (
    <div className="flex flex-col gap-5 p-4 md:p-8">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-body-sm text-muted-foreground">
          <li>
            <Link
              href={PATHS.EMPLOYER.APPLICATIONS}
              className="text-primary hover:underline"
            >
              Applications
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="size-4" />
          </li>
          <li className="text-primary">{application.job.title}</li>
          <li aria-hidden="true">
            <ChevronRight className="size-4" />
          </li>
          <li aria-current="page" className="text-foreground">
            {fullName}
          </li>
        </ol>
      </nav>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="flex flex-col gap-5 lg:col-span-2">
          <ApplicationHeader application={application} />
          <ApplicationResume application={application} />
          <ScreeningQuestions answers={application.screeningAnswers} />
          <TeamNotes notes={application.teamNotes} />
          <ActivityHistory activity={application.activity} />
        </div>

        <aside className="flex flex-col gap-5">
          <ApplicationActions application={application} />
          <MatchScore
            percent={application.matchPercent}
            criteria={application.matchCriteria}
          />
        </aside>
      </div>
    </div>
  );
}
