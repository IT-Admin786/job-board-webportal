import { Metadata } from "next";

import { JobDetail } from "./job-detail";

interface JobDetailPageProps {
  params: Promise<{ jobId: string }>;
}

export const metadata: Metadata = { title: "Job" };

export default async function Page({ params }: JobDetailPageProps) {
  const { jobId } = await params;

  return <JobDetail jobId={jobId} />;
}
