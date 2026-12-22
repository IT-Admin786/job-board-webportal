import { FolderOpen } from "lucide-react";
import type { ReactNode } from "react";

import { getContactDocumentDownloadUrl } from "@/lib/api";
import { DateFormat } from "@/lib/constants";
import type { ApiContactDocument } from "@/lib/schemas";
import { safeDateFormat } from "@/lib/utils";

interface CandidateProfileDocumentItemProps {
  document: ApiContactDocument;
  actions?: ReactNode;
}

export function CandidateProfileDocumentItem({
  document,
  actions,
}: CandidateProfileDocumentItemProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <a
        href={getContactDocumentDownloadUrl(document.contactDocumentId)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Preview ${document.fileName} (opens in a new tab)`}
        className="group -m-2 flex min-w-0 flex-1 basis-48 items-center gap-4 rounded-lg p-2 transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <span
          aria-hidden="true"
          className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary"
        >
          <FolderOpen className="size-7" />
        </span>
        <span className="flex min-w-0 flex-col gap-1">
          <span className="truncate text-body-md font-medium text-foreground group-hover:text-primary">
            {document.fileName}
          </span>
          <span className="text-body-sm text-muted-foreground">
            {safeDateFormat(document.createdAt, DateFormat.MEDIUM_DATE)}
          </span>
        </span>
      </a>
      {actions !== undefined && (
        <div className="flex shrink-0 items-center gap-1">{actions}</div>
      )}
    </div>
  );
}
