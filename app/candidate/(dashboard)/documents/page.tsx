import type { Metadata } from "next";
import { Suspense } from "react";

import { getContactDocumentsOnServer } from "@/lib/api";
import { CandidateDocumentsList } from "./candidate-documents-list";
import { CandidateDocumentsSkeleton } from "./candidate-documents-skeleton";

export const metadata: Metadata = {
  title: "Resume & Documents",
  description: "Manage your resume, cover letters, and supporting documents.",
};

export default function CandidateDocumentsPage() {
  const documentsPromise = getContactDocumentsOnServer();

  return (
    <Suspense fallback={<CandidateDocumentsSkeleton />}>
      <CandidateDocumentsList documentsPromise={documentsPromise} />
    </Suspense>
  );
}
