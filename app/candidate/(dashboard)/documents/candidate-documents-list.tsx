import { LoadError } from "@/components/common";

import type { ApiContactDocument } from "@/lib/schemas";
import { getApiMessage } from "@/lib/utils";
import { CandidateDocuments } from "./candidate-documents";

interface CandidateDocumentsListProps {
  documentsPromise: Promise<ApiResponse<ApiContactDocument[]>>;
}

export async function CandidateDocumentsList({
  documentsPromise,
}: CandidateDocumentsListProps) {
  const response = await documentsPromise;

  if (!response.success || response.data === undefined) {
    return (
      <LoadError
        title="Your documents couldn't be loaded"
        message={getApiMessage(response)}
      />
    );
  }

  return <CandidateDocuments documents={response.data} />;
}
