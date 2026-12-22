import type { ApiContactDocument } from "@/lib/schemas";
import { getApiMessage } from "@/lib/utils";
import { CandidateDocuments } from "./candidate-documents";
import { CandidateDocumentsLoadError } from "./candidate-documents-load-error";

interface CandidateDocumentsListProps {
  documentsPromise: Promise<ApiResponse<ApiContactDocument[]>>;
}

export async function CandidateDocumentsList({
  documentsPromise,
}: CandidateDocumentsListProps) {
  const response = await documentsPromise;

  if (!response.success || response.data === undefined) {
    return <CandidateDocumentsLoadError message={getApiMessage(response)} />;
  }

  return <CandidateDocuments documents={response.data} />;
}
