"use client";

import { CircleAlert } from "lucide-react";
import { useState } from "react";

import { CandidateDocumentsSection } from "@/components/candidate";
import { ConfirmModal } from "@/components/common";
import { Button, Card } from "@/components/ui";

import { CONTACT_DOCUMENT_SECTIONS } from "@/lib/constants";
import type { ApiContactDocument } from "@/lib/schemas";
import { useContactDocuments } from "@/hooks";

export function CandidateDocuments() {
  const [pendingDelete, setPendingDelete] = useState<ApiContactDocument>();
  const { documents, isLoading, isError, refetch, upload, setPrimary, remove } =
    useContactDocuments();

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

  if (isError) {
    return (
      <Card
        as="section"
        className="flex flex-col items-center gap-3 px-4 py-12 text-center"
      >
        <span
          aria-hidden="true"
          className="flex size-12 items-center justify-center rounded-full bg-destructive-subtle text-destructive"
        >
          <CircleAlert className="size-6" />
        </span>
        <div className="flex flex-col gap-1">
          <h2 className="text-heading-sm font-semibold text-foreground">
            Your documents couldn&apos;t be loaded
          </h2>
          <p className="text-body-sm text-muted-foreground">
            Check your connection and try again.
          </p>
        </div>
        <Button size="sm" onClick={() => void refetch()}>
          Try again
        </Button>
      </Card>
    );
  }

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
