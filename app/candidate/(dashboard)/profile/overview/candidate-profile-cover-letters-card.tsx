"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { FileUploadInput } from "@/components/common";
import { Button } from "@/components/ui";

import {
  CONTACT_DOCUMENT_MAX_FILES,
  COVER_LETTER_DOCUMENT_SECTION,
  DOCUMENT_MAX_SIZE_IN_BYTES,
  PATHS,
  PROFILE_SECTION_VISIBLE_ITEM_COUNT,
} from "@/lib/constants";
import type { ApiContactDocument } from "@/lib/schemas";
import { cn } from "@/lib/utils";
import { useContactDocuments } from "@/hooks";
import { CandidateProfileDeleteDocumentModal } from "./candidate-profile-delete-document-modal";
import { CandidateProfileDocumentItem } from "./candidate-profile-document-item";
import {
  CandidateProfileDocumentsCard,
  DOCUMENTS_CARD_ACTION_CLASSES,
} from "./candidate-profile-documents-card";

export function CandidateProfileCoverLettersCard() {
  const [pendingDelete, setPendingDelete] = useState<ApiContactDocument>();
  const { documents, isLoading, isError, refetch, upload, remove } =
    useContactDocuments();

  const coverLetters = documents.filter(
    ({ type }) => type === COVER_LETTER_DOCUMENT_SECTION.type,
  );
  const visibleCoverLetters = coverLetters.slice(
    0,
    PROFILE_SECTION_VISIBLE_ITEM_COUNT,
  );
  const hiddenCount = coverLetters.length - visibleCoverLetters.length;
  const isMutating = upload.isPending || remove.isPending;
  const deletingId = remove.isPending ? remove.variables : undefined;

  const deleteCoverLetter = ({ contactDocumentId }: ApiContactDocument) =>
    remove.mutate(contactDocumentId, {
      onSuccess: () => setPendingDelete(undefined),
    });

  return (
    <CandidateProfileDocumentsCard
      title={COVER_LETTER_DOCUMENT_SECTION.title}
      action={
        <FileUploadInput
          label="Add"
          accept={COVER_LETTER_DOCUMENT_SECTION.accept}
          multiple
          maxFiles={CONTACT_DOCUMENT_MAX_FILES}
          maxSizeInBytes={DOCUMENT_MAX_SIZE_IN_BYTES}
          variant="link"
          leadingIcon={null}
          loading={upload.isPending}
          disabled={isMutating}
          className={DOCUMENTS_CARD_ACTION_CLASSES}
          onFilesSelect={(files) =>
            upload.mutate({ section: COVER_LETTER_DOCUMENT_SECTION, files })
          }
          onValidationError={toast.error}
        />
      }
      isLoading={isLoading}
      isError={isError}
      onRetry={() => void refetch()}
    >
      {coverLetters.length === 0 ? (
        <p className="text-body-sm text-muted-foreground">
          {COVER_LETTER_DOCUMENT_SECTION.emptyText}
        </p>
      ) : (
        <ul className="flex flex-col gap-4" role="list">
          {visibleCoverLetters.map((coverLetter) => (
            <li
              key={coverLetter.contactDocumentId}
              className="rounded-lg border border-border p-3"
            >
              <CandidateProfileDocumentItem
                document={coverLetter}
                actions={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Delete ${coverLetter.fileName}`}
                    loading={deletingId === coverLetter.contactDocumentId}
                    disabled={isMutating}
                    className="border-transparent text-destructive hover:bg-destructive-subtle hover:text-destructive"
                    onClick={() => setPendingDelete(coverLetter)}
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                  </Button>
                }
              />
            </li>
          ))}
        </ul>
      )}
      {hiddenCount > 0 && (
        <Button
          href={PATHS.CANDIDATE.RESUME_AND_DOCUMENTS}
          variant="link"
          className={cn(DOCUMENTS_CARD_ACTION_CLASSES, "self-start")}
        >
          {`See ${hiddenCount} more`}
        </Button>
      )}

      <CandidateProfileDeleteDocumentModal
        title="Delete cover letter?"
        document={pendingDelete}
        isLoading={remove.isPending}
        onClose={() => setPendingDelete(undefined)}
        onConfirm={deleteCoverLetter}
      />
    </CandidateProfileDocumentsCard>
  );
}
