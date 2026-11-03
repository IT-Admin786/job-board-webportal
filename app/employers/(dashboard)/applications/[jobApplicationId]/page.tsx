import { Metadata } from "next";

import { ApplicationDetail } from "./application-detail";

interface ApplicationDetailPageProps {
  params: Promise<{ jobApplicationId: string }>;
}

export const metadata: Metadata = { title: "Application" };

export default async function Page({ params }: ApplicationDetailPageProps) {
  const { jobApplicationId } = await params;

  return <ApplicationDetail jobApplicationId={jobApplicationId} />;
}
