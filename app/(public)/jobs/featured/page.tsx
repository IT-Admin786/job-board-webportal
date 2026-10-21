import type { Metadata } from "next";
import { Suspense } from "react";

import { JobCard, JobCardListSkeleton } from "@/components/jobs";
import { Card, CardHeader } from "@/components/ui";

import { getFeaturedJobs } from "@/lib/api";

export const metadata: Metadata = {
  title: "Featured Jobs",
};

async function FeaturedJobsResults() {
  const response = await getFeaturedJobs({ limit: "50" });
  const jobs = response.data ?? [];

  if (jobs.length === 0) {
    return (
      <p className="text-body-md text-muted-foreground">
        No featured jobs right now. Check back soon.
      </p>
    );
  }

  return (
    <ul
      className="flex flex-col gap-3 md:grid md:auto-rows-fr md:grid-cols-2"
      role="list"
    >
      {jobs.map((job) => (
        <li key={job.jobId}>
          <JobCard job={job} />
        </li>
      ))}
    </ul>
  );
}

export default function FeaturedJobsPage() {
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
        {/* This Suspense boundary is what shows JobCardListSkeleton while FeaturedJobsResults awaits the API. */}
        <Suspense fallback={<JobCardListSkeleton count={6} />}>
          <FeaturedJobsResults />
        </Suspense>
      </Card>
    </main>
  );
}
