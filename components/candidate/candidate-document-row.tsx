import { Download, Trash2 } from "lucide-react";

import {
  Badge,
  Button,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui";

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
  isDisabled?: boolean;
  onSetPrimary?: (contactDocumentId: string) => void;
  onDelete: (document: ApiContactDocument) => void;
}

export function CandidateDocumentRow({
  document,
  downloadUrl,
  canSetPrimary = false,
  isSettingPrimary = false,
  isDisabled = false,
  onSetPrimary,
  onDelete,
}: CandidateDocumentRowProps) {
  const uploadedLabel = safeDateFormat(
    document.createdAt,
    DateFormat.MEDIUM_DATE,
  );

  return (
    <li className="flex flex-wrap items-center gap-4 rounded-lg border border-border p-4 transition-colors hover:border-border-strong sm:flex-nowrap">
      <span
        aria-hidden="true"
        className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-caption font-bold text-primary"
      >
        {getFileExtensionLabel(document.fileName)}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="truncate text-body-md font-medium text-foreground">
            {document.fileName}
          </span>
          {document.isPrimary && <Badge tone="success">Active resume</Badge>}
        </div>
        <span className="text-body-sm text-muted-foreground">
          {formatFileSize(document.fileSize)} · Uploaded {uploadedLabel}
        </span>
      </div>
      <div className="flex w-full shrink-0 items-center justify-end gap-2 sm:w-auto">
        {canSetPrimary && !document.isPrimary && (
          <Button
            variant="tertiary"
            size="sm"
            loading={isSettingPrimary}
            disabled={isDisabled}
            onClick={() => onSetPrimary?.(document.contactDocumentId)}
          >
            Set as Active
          </Button>
        )}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon-sm" asChild>
              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Download ${document.fileName}`}
              >
                <Download aria-hidden="true" className="size-4" />
              </a>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Download</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Delete ${document.fileName}`}
              disabled={isDisabled}
              className="text-destructive hover:bg-destructive-subtle hover:text-destructive"
              onClick={() => onDelete(document)}
            >
              <Trash2 aria-hidden="true" className="size-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Delete</TooltipContent>
        </Tooltip>
      </div>
    </li>
  );
}
