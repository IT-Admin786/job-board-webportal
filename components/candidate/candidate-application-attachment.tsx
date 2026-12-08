import { FileText } from "lucide-react";

import { DateFormat } from "@/lib/constants";
import type { ApiCandidateApplicationAttachment } from "@/lib/schemas";
import { formatFileSize, safeDateFormat } from "@/lib/utils";

interface CandidateApplicationAttachmentProps {
  attachment: ApiCandidateApplicationAttachment;
}

export function CandidateApplicationAttachment({
  attachment,
}: CandidateApplicationAttachmentProps) {
  const details = [
    attachment.size ? formatFileSize(attachment.size) : null,
    `Uploaded ${safeDateFormat(attachment.createdAt, DateFormat.MEDIUM_DATE)}`,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-muted p-4">
      <div className="flex min-w-0 items-center gap-3">
        <FileText
          className="size-5 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <div className="flex min-w-0 flex-col">
          <p className="truncate text-body-sm font-semibold text-foreground">
            {attachment.name}
          </p>
          <p className="text-label-sm text-muted-foreground">{details}</p>
        </div>
      </div>
      <a
        href={attachment.attachmentUrl}
        target="_blank"
        rel="noreferrer"
        download={attachment.name}
        aria-label={`Download ${attachment.name}`}
        className="text-body-sm font-semibold text-primary underline-offset-4 hover:underline"
      >
        Download
      </a>
    </div>
  );
}
