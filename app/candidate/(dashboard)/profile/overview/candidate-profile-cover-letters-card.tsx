"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { CandidateDeleteDocumentModal } from "@/components/candidate";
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
import { useContactDocumentActions } from "@/hooks";
import { CandidateProfileDocumentItem } from "./candidate-profile-document-item";
import { CandidateProfileSectionCard } from "./candidate-profile-section-card";

interface CandidateProfileCoverLettersCardProps {
  documents: ApiContactDocument[];
}

export function CandidateProfileCoverLettersCard({
  documents,
}: CandidateProfileCoverLettersCardProps) {
  const [pendingDelete, setPendingDelete] = useState<ApiContactDocument>();
  const { upload, remove, isRefreshing } = useContactDocumentActions();

  const coverLetters = documents.filter(
    ({ type }) => type === COVER_LETTER_DOCUMENT_SECTION.type,
  );
  const visibleCoverLetters = coverLetters.slice(
    0,
    PROFILE_SECTION_VISIBLE_ITEM_COUNT,
  );
  const hiddenCount = coverLetters.length - visibleCoverLetters.length;
  const isMutating = upload.isPending || remove.isPending || isRefreshing;
  const deletingId = remove.isPending ? remove.variables : undefined;

  const deleteCoverLetter = ({ contactDocumentId }: ApiContactDocument) =>
    remove.mutate(contactDocumentId, {
      onSuccess: () => setPendingDelete(undefined),
    });

  return (
    <CandidateProfileSectionCard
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
          className="px-0 text-body-md font-semibold"
          onFilesSelect={(files) =>
            upload.mutate({ section: COVER_LETTER_DOCUMENT_SECTION, files })
          }
          onValidationError={toast.error}
        />
      }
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
          className="self-start px-0 text-body-md font-semibold"
        >
          {`See ${hiddenCount} more`}
        </Button>
      )}

      <CandidateDeleteDocumentModal
        title="Delete cover letter?"
        document={pendingDelete}
        isLoading={remove.isPending}
        onClose={() => setPendingDelete(undefined)}
        onConfirm={deleteCoverLetter}
      />
    </CandidateProfileSectionCard>
  );
}
