import type { Metadata } from "next";

import { CandidateApplications } from "./candidate-applications";

export const metadata: Metadata = {
  title: "My Applications",
  description: "Track the status of every job you have applied to.",
};

export default function CandidateApplicationsPage() {
  return <CandidateApplications />;
}
