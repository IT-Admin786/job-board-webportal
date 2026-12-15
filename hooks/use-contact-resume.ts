"use client";

import { use } from "react";

import type { ApiContactDocument } from "@/lib/schemas";
import { ContactDocumentTypeEnum } from "@/lib/types";
import { useContactDocuments } from "@/hooks/use-contact-documents";

/**
 * The signed-in candidate's resume, seeded by a server request that streams in.
 * Suspends until that request settles, so call it inside a Suspense boundary.
 */
export function useContactResume(
  documentsPromise: Promise<ApiPaginationResponse<ApiContactDocument[]>>,
) {
  const initialResponse = use(documentsPromise);
  const { documents, isLoading, isError } =
    useContactDocuments(initialResponse);

  return {
    resume: documents.find(
      ({ type }) => type === ContactDocumentTypeEnum.RESUME,
    ),
    isLoading,
    isError,
  };
}
