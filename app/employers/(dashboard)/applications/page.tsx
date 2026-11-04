import { Metadata } from "next";

import { ApplicationsList } from "./applications-list";

interface ApplicationsPageProps {
  searchParams: Promise<{ jobId?: string }>;
}

export const metadata: Metadata = { title: "Applications" };

export default async function Page({ searchParams }: ApplicationsPageProps) {
  const { jobId } = await searchParams;

  return <ApplicationsList initialJobId={jobId} />;
}
