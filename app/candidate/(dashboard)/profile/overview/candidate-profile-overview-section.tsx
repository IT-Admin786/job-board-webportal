import { getContactDocumentsOnServer } from "@/lib/api";
import { CandidateProfileOverview } from "./candidate-profile-overview";

/** Loads the documents on the server; streamed in behind Suspense. */
export async function CandidateProfileOverviewSection() {
  const documentsResponse = await getContactDocumentsOnServer();

  return (
    <CandidateProfileOverview initialDocumentsResponse={documentsResponse} />
  );
}
