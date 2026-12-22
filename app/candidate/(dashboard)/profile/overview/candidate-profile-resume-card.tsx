"use client";

import { Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { FileUploadInput } from "@/components/common";
import { Button } from "@/components/ui";

import {
  DOCUMENT_MAX_SIZE_IN_BYTES,
  RESUME_DOCUMENT_SECTION,
} from "@/lib/constants";
import type { ApiContactDocument } from "@/lib/schemas";
import { useContactDocuments } from "@/hooks";
import { CandidateProfileDeleteDocumentModal } from "./candidate-profile-delete-document-modal";
import { CandidateProfileDocumentItem } from "./candidate-profile-document-item";
import {
  CandidateProfileDocumentsCard,
  DOCUMENTS_CARD_ACTION_CLASSES,
} from "./candidate-profile-documents-card";
import { CandidateProfileEmptyState } from "./candidate-profile-empty-state";

export function CandidateProfileResumeCard() {
  const router = useRouter();
  const [pendingDelete, setPendingDelete] = useState<ApiContactDocument>();
  const { documents, isLoading, isError, refetch, upload, remove } =
    useContactDocuments();

  const resumes = documents.filter(
    ({ type }) => type === RESUME_DOCUMENT_SECTION.type,
  );
  const resume = resumes.find(({ isPrimary }) => isPrimary) ?? resumes.at(0);
  const isMutating = upload.isPending || remove.isPending;

  const uploadResume = (files: File[]) =>
    upload.mutate(
      { section: RESUME_DOCUMENT_SECTION, files },
      { onSuccess: () => router.refresh() },
    );

  const deleteResume = ({ contactDocumentId }: ApiContactDocument) =>
    remove.mutate(contactDocumentId, {
      onSuccess: () => {
        setPendingDelete(undefined);
        router.refresh();
      },
    });

  const uploadInputProps = {
    accept: RESUME_DOCUMENT_SECTION.accept,
    maxFiles: 1,
    maxSizeInBytes: DOCUMENT_MAX_SIZE_IN_BYTES,
    leadingIcon: null,
    loading: upload.isPending,
    disabled: isMutating,
    onFilesSelect: uploadResume,
    onValidationError: toast.error,
  };

  return (
    <CandidateProfileDocumentsCard
      title={RESUME_DOCUMENT_SECTION.title}
      action={
        resume !== undefined && (
          <div className="flex items-center gap-6">
            <FileUploadInput
              {...uploadInputProps}
              label="Update"
              variant="link"
              className={DOCUMENTS_CARD_ACTION_CLASSES}
            />
            <Button
              variant="link"
              loading={remove.isPending}
              disabled={isMutating}
              className={DOCUMENTS_CARD_ACTION_CLASSES}
              onClick={() => setPendingDelete(resume)}
            >
              Delete
            </Button>
          </div>
        )
      }
      isLoading={isLoading}
      isError={isError}
      onRetry={() => void refetch()}
    >
      {resume === undefined ? (
        <CandidateProfileEmptyState
          isBoxed
          icon={Upload}
          title="No resume uploaded yet"
          description="Upload your resume (PDF, DOC or DOCX) to apply to jobs faster."
          action={
            <FileUploadInput
              {...uploadInputProps}
              label={RESUME_DOCUMENT_SECTION.uploadLabel}
              variant="primary"
            />
          }
        />
      ) : (
        <CandidateProfileDocumentItem document={resume} />
      )}

      <CandidateProfileDeleteDocumentModal
        title="Delete resume?"
        document={pendingDelete}
        isLoading={remove.isPending}
        onClose={() => setPendingDelete(undefined)}
        onConfirm={deleteResume}
      />
    </CandidateProfileDocumentsCard>
  );
}
