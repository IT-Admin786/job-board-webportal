"use client";

import { useId } from "react";
import { toast } from "sonner";

import { FileUploadInput } from "@/components/common";
import { Card, Skeleton } from "@/components/ui";

import { getContactDocumentDownloadUrl } from "@/lib/api";
import {
  CONTACT_DOCUMENT_MAX_FILES,
  DOCUMENT_MAX_SIZE_IN_BYTES,
} from "@/lib/constants";
import type { ApiContactDocument } from "@/lib/schemas";
import {
  ContactDocumentTypeEnum,
  type ContactDocumentSection,
} from "@/lib/types";
import { CandidateDocumentRow } from "./candidate-document-row";

interface CandidateDocumentsSectionProps {
  section: ContactDocumentSection;
  documents: ApiContactDocument[];
  isLoading?: boolean;
  isUploading?: boolean;
  settingPrimaryId?: string;
  onUpload: (section: ContactDocumentSection, files: File[]) => void;
  onSetPrimary: (contactDocumentId: string) => void;
  onDelete: (document: ApiContactDocument) => void;
}

export function CandidateDocumentsSection({
  section,
  documents,
  isLoading = false,
  isUploading = false,
  settingPrimaryId,
  onUpload,
  onSetPrimary,
  onDelete,
}: CandidateDocumentsSectionProps) {
  const headingId = useId();
  const isResume = section.type === ContactDocumentTypeEnum.RESUME;

  return (
    <Card
      as="section"
      padded="none"
      aria-labelledby={headingId}
      aria-busy={isLoading || isUploading}
      className="flex flex-col gap-4 p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id={headingId}
          className="text-heading-sm font-semibold text-foreground"
        >
          {section.title}
        </h2>
        <FileUploadInput
          label={section.uploadLabel}
          accept={section.accept}
          multiple={section.allowsMultiple}
          maxFiles={section.allowsMultiple ? CONTACT_DOCUMENT_MAX_FILES : 1}
          maxSizeInBytes={DOCUMENT_MAX_SIZE_IN_BYTES}
          loading={isUploading}
          onFilesSelect={(files) => onUpload(section, files)}
          onValidationError={toast.error}
        />
      </div>

      {isLoading ? (
        <Skeleton className="h-20 w-full" />
      ) : documents.length > 0 ? (
        <ul className="flex flex-col gap-3" role="list">
          {documents.map((document) => (
            <CandidateDocumentRow
              key={document.contactDocumentId}
              document={document}
              downloadUrl={getContactDocumentDownloadUrl(
                document.contactDocumentId,
              )}
              canSetPrimary={isResume}
              isSettingPrimary={settingPrimaryId === document.contactDocumentId}
              onSetPrimary={onSetPrimary}
              onDelete={onDelete}
            />
          ))}
        </ul>
      ) : (
        <p className="text-body-sm text-muted-foreground">
          {section.emptyText}
        </p>
      )}
    </Card>
  );
}
