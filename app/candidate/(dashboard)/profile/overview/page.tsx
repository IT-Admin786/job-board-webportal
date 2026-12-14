import type { Metadata } from "next";

import { getContactDocumentsOnServer } from "@/lib/api";
import { CandidateProfileOverview } from "./candidate-profile-overview";

export const metadata: Metadata = {
  title: "Profile Overview",
  description: "See your profile, contact details, and active resume.",
};

export default async function CandidateProfileOverviewPage() {
  const documentsResponse = await getContactDocumentsOnServer();

  return (
    <CandidateProfileOverview initialDocumentsResponse={documentsResponse} />
  );
}
