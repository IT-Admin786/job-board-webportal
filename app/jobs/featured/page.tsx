import type { Metadata } from "next";

import { JobCard } from "@/components/jobs";
import { Card, CardHeader } from "@/components/ui";

import { getFeaturedJobs } from "@/lib/api";

export const metadata: Metadata = {
  title: "Featured Jobs",
};

export default async function FeaturedJobsPage() {
  const response = await getFeaturedJobs({ limit: "50" });
  const jobs = response.data ?? [];

  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="transparent"
        layout="container"
        aria-label="Featured jobs"
      >
        <CardHeader>Featured Jobs</CardHeader>
        {jobs.length > 0 ? (
          <ul
            className="flex flex-col gap-3 md:grid md:grid-cols-2"
            role="list"
          >
            {jobs.map((job) => (
              <li key={job.jobId}>
                <JobCard job={job} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-body-md text-muted-foreground">
            No featured jobs right now. Check back soon.
          </p>
        )}
      </Card>
    </main>
  );
}
