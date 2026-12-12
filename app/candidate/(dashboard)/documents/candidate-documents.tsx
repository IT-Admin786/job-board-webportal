"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import { CandidateDocumentsSection } from "@/components/candidate";
import { ConfirmModal } from "@/components/common";

import { CONTACT_DOCUMENT_SECTIONS } from "@/lib/constants";
import type { ApiContactDocument } from "@/lib/schemas";
import { useContactDocuments } from "@/hooks";

export function CandidateDocuments() {
  const [pendingDelete, setPendingDelete] = useState<ApiContactDocument>();
  const { documents, isLoading, isError, upload, setPrimary, remove } =
    useContactDocuments();

  useEffect(() => {
    if (isError) {
      toast.error(
        "Your documents couldn't be loaded. Refresh the page to try again.",
      );
    }
  }, [isError]);

  const uploadingType = upload.isPending
    ? upload.variables.section.type
    : undefined;
  const settingPrimaryId = setPrimary.isPending
    ? setPrimary.variables
    : undefined;

  const handleConfirmDelete = () => {
    if (pendingDelete === undefined) {
      return;
    }

    remove.mutate(pendingDelete.contactDocumentId, {
      onSuccess: () => setPendingDelete(undefined),
    });
  };

  return (
    <>
      {CONTACT_DOCUMENT_SECTIONS.map((section) => (
        <CandidateDocumentsSection
          key={section.type}
          section={section}
          documents={documents.filter(({ type }) => type === section.type)}
          isLoading={isLoading}
          isUploading={uploadingType === section.type}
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

      <ConfirmModal
        isOpen={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(undefined)}
        variant="destructive"
        title="Delete document?"
        description={`"${pendingDelete?.fileName}" will be removed from your profile. Applications you already submitted keep their own copy.`}
        confirmLabel="Delete"
        isLoading={remove.isPending}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}
