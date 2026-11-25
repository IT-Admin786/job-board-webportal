import { Badge, Button } from "@/components/ui";

import { DateFormat } from "@/lib/constants";
import type { ApiContactDocument } from "@/lib/schemas";
import {
  formatFileSize,
  getFileExtensionLabel,
  safeDateFormat,
} from "@/lib/utils";

interface CandidateDocumentRowProps {
  document: ApiContactDocument;
  downloadUrl: string;
  canSetPrimary?: boolean;
  isSettingPrimary?: boolean;
  onSetPrimary?: (contactDocumentId: string) => void;
  onDelete: (document: ApiContactDocument) => void;
}

export function CandidateDocumentRow({
  document,
  downloadUrl,
  canSetPrimary = false,
  isSettingPrimary = false,
  onSetPrimary,
  onDelete,
}: CandidateDocumentRowProps) {
  const uploadedLabel = safeDateFormat(
    document.createdAt,
    DateFormat.LONG_DATE,
  );

  return (
    <li className="flex flex-wrap items-center gap-3 rounded-md border border-border p-4 sm:flex-nowrap">
      <span
        aria-hidden="true"
        className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-primary-50 text-caption font-bold text-primary"
      >
        {getFileExtensionLabel(document.fileName)}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-body-md font-medium text-foreground">
          {document.fileName}
        </span>
        <span className="text-caption text-muted-foreground">
          {formatFileSize(document.fileSize)} · Uploaded {uploadedLabel}
        </span>
        {document.isPrimary && (
          <Badge tone="success" className="self-start">
            Active resume — sent with applications
          </Badge>
        )}
      </div>
      <div className="flex w-full shrink-0 items-center justify-end gap-1 sm:w-auto">
        <Button variant="tertiary" size="sm" asChild>
          <a href={downloadUrl} target="_blank" rel="noopener noreferrer">
            Download
          </a>
        </Button>
        {canSetPrimary && !document.isPrimary && (
          <Button
            variant="tertiary"
            size="sm"
            loading={isSettingPrimary}
            onClick={() => onSetPrimary?.(document.contactDocumentId)}
          >
            Set as Active
          </Button>
        )}
        <Button variant="tertiary" size="sm" onClick={() => onDelete(document)}>
          Delete
        </Button>
      </div>
    </li>
  );
}
