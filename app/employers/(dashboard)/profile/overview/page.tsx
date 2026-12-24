import type { Metadata } from "next";
import { Suspense } from "react";

import { EmployerProfileOverview } from "./employer-profile-overview";
import { EmployerProfileOverviewSkeleton } from "./employer-profile-overview-skeleton";

export const metadata: Metadata = {
  title: "Profile Overview",
  description:
    "See your contact details, school, active job postings, recruiting activity and background.",
};

export default function EmployerProfileOverviewPage() {
  return (
    <div className="p-4 md:p-8">
      <Suspense fallback={<EmployerProfileOverviewSkeleton />}>
        <EmployerProfileOverview />
      </Suspense>
    </div>
  );
}
