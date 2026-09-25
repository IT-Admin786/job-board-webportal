import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { JobDetailView, JobDetailViewSkeleton } from "@/components/jobs";

import { getJobDetail } from "@/lib/api";
import { stripHtml } from "@/lib/utils";

interface JobDetailPageProps {
  params: Promise<{ jobId: string }>;
}

export async function generateMetadata({
  params,
}: JobDetailPageProps): Promise<Metadata> {
  const { jobId } = await params;

  const response = await getJobDetail(jobId);
  if (!response.data) return {};

  return {
    title: response.data.title,
    description: stripHtml(response.data.description) || undefined,
  };
}

async function JobDetailContent({ jobId }: { jobId: string }) {
  const response = await getJobDetail(jobId);
  if (!response.data) notFound();

  return <JobDetailView job={response.data} />;
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { jobId } = await params;

  return (
    // This Suspense boundary is what shows JobDetailViewSkeleton while JobDetailContent awaits the API.
    <Suspense fallback={<JobDetailViewSkeleton />}>
      <JobDetailContent jobId={jobId} />
    </Suspense>
  );
}
