"use client";

import { Upload } from "lucide-react";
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
import { formatFileSize } from "@/lib/utils";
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
  const hasDocuments = documents.length > 0;
  const SectionIcon = section.icon;

  const renderUploadInput = (variant: "primary" | "secondary") => (
    <FileUploadInput
      label={section.uploadLabel}
      accept={section.accept}
      multiple={section.allowsMultiple}
      maxFiles={section.allowsMultiple ? CONTACT_DOCUMENT_MAX_FILES : 1}
      maxSizeInBytes={DOCUMENT_MAX_SIZE_IN_BYTES}
      variant={variant}
      leadingIcon={<Upload className="size-4" />}
      loading={isUploading}
      onFilesSelect={(files) => onUpload(section, files)}
      onValidationError={toast.error}
    />
  );

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col gap-3">
          <Skeleton className="h-18 w-full" />
          <Skeleton className="h-18 w-full" />
        </div>
      );
    }

    if (!hasDocuments) {
      return (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border bg-muted px-4 py-8 text-center">
          <span
            aria-hidden="true"
            className="flex size-12 items-center justify-center rounded-full bg-primary-subtle text-primary"
          >
            <SectionIcon className="size-6" />
          </span>
          <div className="flex max-w-md flex-col gap-1">
            <p className="text-body-md font-semibold text-foreground">
              {section.emptyText}
            </p>
            <p className="text-body-sm text-muted-foreground">
              {section.emptyDescription} Max{" "}
              {formatFileSize(DOCUMENT_MAX_SIZE_IN_BYTES)} per file.
            </p>
          </div>
          {renderUploadInput("primary")}
        </div>
      );
    }

    return (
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
    );
  };

  return (
    <Card
      as="section"
      padded="none"
      aria-labelledby={headingId}
      aria-busy={isLoading || isUploading}
      className="flex flex-col gap-5 p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary"
          >
            <SectionIcon className="size-5" />
          </span>
          <div className="flex min-w-0 flex-col gap-0.5">
            <h2
              id={headingId}
              className="text-heading-sm font-semibold text-foreground"
            >
              {section.title}
            </h2>
            <p className="text-body-sm text-muted-foreground">
              {section.description}
            </p>
          </div>
        </div>
        {!isLoading && hasDocuments && renderUploadInput("secondary")}
      </div>

      {renderContent()}
    </Card>
  );
}
