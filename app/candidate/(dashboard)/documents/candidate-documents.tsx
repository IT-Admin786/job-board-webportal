"use client";

import { useState } from "react";

import {
  CandidateDeleteDocumentModal,
  CandidateDocumentsSection,
} from "@/components/candidate";

import { CONTACT_DOCUMENT_SECTIONS } from "@/lib/constants";
import type { ApiContactDocument } from "@/lib/schemas";
import { useContactDocumentActions } from "@/hooks";

interface CandidateDocumentsProps {
  documents: ApiContactDocument[];
}

export function CandidateDocuments({ documents }: CandidateDocumentsProps) {
  const [pendingDelete, setPendingDelete] = useState<ApiContactDocument>();
  const { upload, setPrimary, remove, isRefreshing } =
    useContactDocumentActions();

  const uploadingType = upload.isPending
    ? upload.variables.section.type
    : undefined;
  const isBusy =
    upload.isPending ||
    setPrimary.isPending ||
    remove.isPending ||
    isRefreshing;
  const settingPrimaryId = setPrimary.isPending
    ? setPrimary.variables
    : undefined;

  const deleteDocument = ({ contactDocumentId }: ApiContactDocument) =>
    remove.mutate(contactDocumentId, {
      onSuccess: () => setPendingDelete(undefined),
    });

  return (
    <>
      {CONTACT_DOCUMENT_SECTIONS.map((section) => (
        <CandidateDocumentsSection
          key={section.type}
          section={section}
          documents={documents.filter(({ type }) => type === section.type)}
          isUploading={uploadingType === section.type}
          isBusy={isBusy}
          settingPrimaryId={settingPrimaryId}
          onUpload={(uploadSection, files) =>
            upload.mutate({ section: uploadSection, files })
          }
          onSetPrimary={(contactDocumentId) =>
            setPrimary.mutate(contactDocumentId)
          }
          onDelete={setPendingDelete}
        />
      ))}

      <CandidateDeleteDocumentModal
        title="Delete document?"
        document={pendingDelete}
        isLoading={remove.isPending}
        onClose={() => setPendingDelete(undefined)}
        onConfirm={deleteDocument}
      />
    </>
  );
}
