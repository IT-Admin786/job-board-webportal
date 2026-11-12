import { Metadata } from "next";

import { DashboardSummary } from "./dashboard-summary";
import { JobPerformance } from "./job-performance";
import { RecentApplicants } from "./recent-applicants";

export const metadata: Metadata = {
  title: "Employer Dashboard",
};

export default function Page() {
  return (
    <div className="flex flex-col gap-5 p-4 md:p-8">
      <DashboardSummary />
      <JobPerformance />
      <RecentApplicants />
    </div>
  );
}
