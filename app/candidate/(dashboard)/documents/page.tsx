import type { Metadata } from "next";

import { CandidateDocuments } from "./candidate-documents";

export const metadata: Metadata = {
  title: "Resume & Documents",
  description: "Manage your resume, cover letters, and supporting documents.",
};

export default function CandidateDocumentsPage() {
  return <CandidateDocuments />;
}
