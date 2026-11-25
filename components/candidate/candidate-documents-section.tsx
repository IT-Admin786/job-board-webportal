"use client";

import { Plus } from "lucide-react";
import { useId, useRef, type ChangeEvent } from "react";
import { toast } from "sonner";

import { Button, Card, Skeleton } from "@/components/ui";

import { getContactDocumentDownloadUrl } from "@/lib/api";
import {
  CONTACT_DOCUMENT_MAX_FILES,
  DOCUMENT_MAX_SIZE_IN_BYTES,
  DOCUMENT_MAX_SIZE_IN_MB,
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

function getUploadError(files: File[], allowsMultiple: boolean) {
  const maxFiles = allowsMultiple ? CONTACT_DOCUMENT_MAX_FILES : 1;

  if (files.length > maxFiles) {
    return `You can upload up to ${maxFiles} files at a time.`;
  }

  if (files.some((file) => file.size > DOCUMENT_MAX_SIZE_IN_BYTES)) {
    return `Each file must be ${DOCUMENT_MAX_SIZE_IN_MB} MB or smaller.`;
  }

  return null;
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
  const inputRef = useRef<HTMLInputElement>(null);
  const isResume = section.type === ContactDocumentTypeEnum.RESUME;

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";

    if (files.length === 0) {
      return;
    }

    const error = getUploadError(files, section.allowsMultiple);

    if (error) {
      toast.error(error);
      return;
    }

    onUpload(section, files);
  };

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
        <Button
          variant="tertiary"
          size="sm"
          leadingIcon={<Plus className="size-4" />}
          loading={isUploading}
          onClick={() => inputRef.current?.click()}
        >
          {section.uploadLabel}
        </Button>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept={section.accept}
          multiple={section.allowsMultiple}
          aria-label={section.uploadLabel}
          onChange={handleFileChange}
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
