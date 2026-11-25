import type { Metadata } from "next";

import { CandidateProfileSidebar } from "@/components/candidate";

import { CandidateDocuments } from "./candidate-documents";

export const metadata: Metadata = {
  title: "Resume & Documents",
  description: "Manage your resume, cover letters, and supporting documents.",
};

export default function CandidateDocumentsPage() {
  return (
    <main className="flex min-h-screen flex-col bg-muted">
      <div className="mx-auto flex w-full max-w-content flex-col gap-8 px-6 py-8 lg:flex-row lg:items-start">
        <CandidateProfileSidebar />

        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <h1 className="text-heading-lg font-bold text-foreground">
            Resume &amp; Documents
          </h1>

          <CandidateDocuments />
        </div>
      </div>
    </main>
  );
}
