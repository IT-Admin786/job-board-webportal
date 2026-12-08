import Link from "next/link";

import { RecentApplicantsTable } from "@/components/employer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

import { ApiEmployerJobDetail, ApiJobRecentApplication } from "@/lib/schemas";
import { getEmployerJobApplicationsLink } from "@/lib/utils";

interface JobDetailRecentApplicationsProps {
  job: ApiEmployerJobDetail;
  applications: ApiJobRecentApplication[];
}

export function JobDetailRecentApplications({
  job,
  applications,
}: JobDetailRecentApplicationsProps) {
  const applicants = applications.map((application) => ({
    ...application,
    job: { jobId: job.jobId, title: job.title },
  }));

  return (
    <Card
      as="section"
      padded="none"
      raised
      aria-labelledby="job-recent-applications-heading"
      className="overflow-hidden"
    >
      <CardHeader className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle px-6 py-5">
        <CardTitle id="job-recent-applications-heading" as="h2" size="md">
          Recent Applications
        </CardTitle>
        {applicants.length > 0 && (
          <Link
            href={getEmployerJobApplicationsLink(job.jobId)}
            className="text-body-sm font-medium text-primary hover:underline"
          >
            View all
          </Link>
        )}
      </CardHeader>

      <CardContent>
        <RecentApplicantsTable
          applicants={applicants}
          emptyMessage="No one has applied to this job yet."
          showJobColumn={false}
        />
      </CardContent>
    </Card>
  );
}
