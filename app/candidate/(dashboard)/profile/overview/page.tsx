import type { Metadata } from "next";
import { Suspense } from "react";

import { CandidateProfileOverviewSection } from "./candidate-profile-overview-section";
import { CandidateProfileOverviewSkeleton } from "./candidate-profile-overview-skeleton";

export const metadata: Metadata = {
  title: "Profile Overview",
  description: "See your profile, contact details, and active resume.",
};

export default function CandidateProfileOverviewPage() {
  return (
    <Suspense fallback={<CandidateProfileOverviewSkeleton />}>
      <CandidateProfileOverviewSection />
    </Suspense>
  );
}
