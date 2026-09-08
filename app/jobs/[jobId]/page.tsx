import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JobDetailScreen } from "@/components/jobs";

import { getJobById } from "@/lib/api";

interface JobDetailPageProps {
  params: Promise<{ jobId: string }>;
}

export async function generateMetadata({
  params,
}: JobDetailPageProps): Promise<Metadata> {
  const { jobId } = await params;
  const job = getJobById(jobId);

  if (!job) return {};

  return {
    title: `${job.title} at ${job.companyName}`,
    description: job.about[0],
  };
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { jobId } = await params;
  const job = getJobById(jobId);

  if (!job) notFound();

  return <JobDetailScreen job={job} />;
}
