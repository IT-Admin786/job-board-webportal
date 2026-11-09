import { ExternalLink, FileText } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

import { ApiApplicantAttachment } from "@/lib/schemas";

interface ApplicationDocumentsProps {
  resume?: ApiApplicantAttachment | null;
  coverLetter?: ApiApplicantAttachment | null;
}

export function ApplicationDocuments({
  resume,
  coverLetter,
}: ApplicationDocumentsProps) {
  const documents = [
    { label: "Resume", attachment: resume },
    { label: "Cover Letter", attachment: coverLetter },
  ];

  return (
    <Card as="section" padded="md" raised aria-labelledby="documents-heading">
      <CardHeader className="mb-4">
        <CardTitle id="documents-heading" className="text-heading-sm">
          Documents
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col gap-3" role="list">
          {documents.map(({ label, attachment }) => (
            <li
              key={label}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-muted p-4"
            >
              <span className="flex min-w-0 items-center gap-3">
                <FileText
                  className="size-5 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <span className="flex min-w-0 flex-col">
                  <span className="text-body-sm font-medium text-foreground">
                    {label}
                  </span>
                  <span className="truncate text-caption text-muted-foreground">
                    {attachment?.name ?? "Not provided"}
                  </span>
                </span>
              </span>
              {attachment && (
                <a
                  href={attachment.attachmentUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-body-sm font-medium text-primary hover:underline"
                  aria-label={`Open ${label.toLowerCase()} in a new tab`}
                >
                  Open
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
