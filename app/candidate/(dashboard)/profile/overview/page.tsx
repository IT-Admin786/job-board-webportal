import type { Metadata } from "next";

import { CandidateProfileOverview } from "./candidate-profile-overview";

export const metadata: Metadata = {
  title: "Profile Overview",
  description: "See your profile, contact details, and active resume.",
};

export default function CandidateProfileOverviewPage() {
  return <CandidateProfileOverview />;
}
