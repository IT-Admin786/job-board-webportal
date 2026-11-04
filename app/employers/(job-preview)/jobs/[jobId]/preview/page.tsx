import { Metadata } from "next";

import { JobPreview } from "./job-preview";

interface JobPreviewPageProps {
  params: Promise<{ jobId: string }>;
}

export const metadata: Metadata = {
  title: "Job Preview",
  robots: { index: false, follow: false },
};

export default async function Page({ params }: JobPreviewPageProps) {
  const { jobId } = await params;

  return <JobPreview jobId={jobId} />;
}
