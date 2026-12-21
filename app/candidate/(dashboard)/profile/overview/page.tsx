import type { Metadata } from "next";
import { Suspense } from "react";

import { getCandidateProfileOnServer } from "@/lib/api";
import { CandidateProfileOverview } from "./candidate-profile-overview";
import { CandidateProfileOverviewSkeleton } from "./candidate-profile-overview-skeleton";

export const metadata: Metadata = {
  title: "Profile Overview",
  description:
    "See your profile, contact details, work experience, education, and active resume.",
};

export default function CandidateProfileOverviewPage() {
  const profilePromise = getCandidateProfileOnServer();

  return (
    <Suspense fallback={<CandidateProfileOverviewSkeleton />}>
      <CandidateProfileOverview profilePromise={profilePromise} />
    </Suspense>
  );
}
