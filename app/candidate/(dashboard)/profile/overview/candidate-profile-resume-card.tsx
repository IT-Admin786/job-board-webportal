"use client";

import { Upload } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { CandidateDeleteDocumentModal } from "@/components/candidate";
import { FileUploadInput } from "@/components/common";
import { Button } from "@/components/ui";

import {
  DOCUMENT_MAX_SIZE_IN_BYTES,
  RESUME_DOCUMENT_SECTION,
} from "@/lib/constants";
import type { ApiContactDocument } from "@/lib/schemas";
import { useContactDocumentActions } from "@/hooks";
import { CandidateProfileDocumentItem } from "./candidate-profile-document-item";
import { CandidateProfileEmptyState } from "./candidate-profile-empty-state";
import { CandidateProfileSectionCard } from "./candidate-profile-section-card";

interface CandidateProfileResumeCardProps {
  documents: ApiContactDocument[];
}

export function CandidateProfileResumeCard({
  documents,
}: CandidateProfileResumeCardProps) {
  const [pendingDelete, setPendingDelete] = useState<ApiContactDocument>();
  const { upload, remove, isRefreshing } = useContactDocumentActions();

  const resumes = documents.filter(
    ({ type }) => type === RESUME_DOCUMENT_SECTION.type,
  );
  const resume = resumes.find(({ isPrimary }) => isPrimary) ?? resumes.at(0);
  const isMutating = upload.isPending || remove.isPending || isRefreshing;

  const uploadResume = (files: File[]) =>
    upload.mutate({ section: RESUME_DOCUMENT_SECTION, files });

  const deleteResume = ({ contactDocumentId }: ApiContactDocument) =>
    remove.mutate(contactDocumentId, {
      onSuccess: () => setPendingDelete(undefined),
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
    <CandidateProfileSectionCard
      title={RESUME_DOCUMENT_SECTION.title}
      action={
        resume !== undefined && (
          <div className="flex items-center gap-6">
            <FileUploadInput
              {...uploadInputProps}
              label="Update"
              variant="link"
              className="px-0 text-body-md font-semibold"
            />
            <Button
              variant="link"
              loading={remove.isPending}
              disabled={isMutating}
              className="px-0 text-body-md font-semibold"
              onClick={() => setPendingDelete(resume)}
            >
              Delete
            </Button>
          </div>
        )
      }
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

      <CandidateDeleteDocumentModal
        title="Delete resume?"
        document={pendingDelete}
        isLoading={remove.isPending}
        onClose={() => setPendingDelete(undefined)}
        onConfirm={deleteResume}
      />
    </CandidateProfileSectionCard>
  );
}
