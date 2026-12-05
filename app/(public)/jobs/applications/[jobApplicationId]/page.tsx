import type { Metadata } from "next";

import { ApplicationDetail } from "./application-detail";

interface ApplicationDetailPageProps {
  params: Promise<{ jobApplicationId: string }>;
}

export const metadata: Metadata = {
  title: "Application Details",
  description: "Track the progress of your job application.",
};

export default async function ApplicationDetailPage({
  params,
}: ApplicationDetailPageProps) {
  const { jobApplicationId } = await params;

  return <ApplicationDetail jobApplicationId={jobApplicationId} />;
}
