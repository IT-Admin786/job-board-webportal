import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JobDetailView } from "@/components/jobs";

import { getJobDetail } from "@/lib/api";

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
    description: response.data.description ?? undefined,
  };
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { jobId } = await params;

  const response = await getJobDetail(jobId);
  if (!response.data) notFound();

  return <JobDetailView job={response.data} />;
}
