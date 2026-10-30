import { Metadata } from "next";

import { DashboardSummary } from "./dashboard-summary";
import { JobPerformance } from "./job-performance";
import { RecentApplicants } from "./recent-applicants";

export const metadata: Metadata = {
  title: "Employer Dashboard",
};

interface PageProps {
  searchParams: Promise<{ search?: string }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search } = await searchParams;

  return (
    <>
      <DashboardSummary />
      <JobPerformance search={search} />
      <RecentApplicants search={search} />
    </>
  );
}
