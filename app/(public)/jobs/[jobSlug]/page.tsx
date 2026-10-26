import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { JobDetailView, JobDetailViewSkeleton } from "@/components/jobs";

import { getJobDetail } from "@/lib/api";
import { stripHtml } from "@/lib/utils";

interface JobDetailPageProps {
  params: Promise<{ jobSlug: string }>;
}

export async function generateMetadata({
  params,
}: JobDetailPageProps): Promise<Metadata> {
  const { jobSlug } = await params;

  const response = await getJobDetail(jobSlug);
  if (!response.data) return {};

  return {
    title: response.data.title,
    description: stripHtml(response.data.description) || undefined,
  };
}

async function JobDetailContent({ jobSlug }: { jobSlug: string }) {
  const response = await getJobDetail(jobSlug);
  if (!response.data) notFound();

  return <JobDetailView job={response.data} />;
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { jobSlug } = await params;

  return (
    // This Suspense boundary is what shows JobDetailViewSkeleton while JobDetailContent awaits the API.
    <Suspense fallback={<JobDetailViewSkeleton />}>
      <JobDetailContent jobSlug={jobSlug} />
    </Suspense>
  );
}
