"use client";

import { Download, ExternalLink, Eye, FileText } from "lucide-react";
import { Route } from "next";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui";

import { ACTION_NOT_AVAILABLE_MESSAGE } from "@/lib/constants";
import { ApiApplicantAttachment } from "@/lib/schemas";
import { formatFileSize } from "@/lib/utils";
import { CandidateSectionCard } from "./candidate-section-card";

interface CandidateResumeProps {
  resume?: ApiApplicantAttachment | null;
  coverLetter?: ApiApplicantAttachment | null;
  applicantName: string;
}

const getFileDetails = ({ mimeType, size }: ApiApplicantAttachment) =>
  [mimeType?.split("/").pop()?.toUpperCase(), size && formatFileSize(size)]
    .filter(Boolean)
    .join(" · ");

export function CandidateResume({
  resume,
  coverLetter,
  applicantName,
}: CandidateResumeProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  /** Browsers ignore `download` on links to another origin, so the file is fetched first. */
  const downloadResume = async ({
    attachmentUrl,
    name,
  }: ApiApplicantAttachment) => {
    setIsDownloading(true);
    try {
      const response = await fetch(attachmentUrl);
      if (!response.ok) throw new Error(response.statusText);

      const fileUrl = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = fileUrl;
      link.download = name;
      link.click();
      URL.revokeObjectURL(fileUrl);
    } catch {
      toast.error("The resume couldn't be downloaded", {
        description: "Open it in a new tab and save it from there.",
        action: {
          label: "Open resume",
          onClick: () =>
            window.open(attachmentUrl, "_blank", "noopener,noreferrer"),
        },
      });
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <CandidateSectionCard title="Resume" isCollapsibleOnMobile>
      {resume ? (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <FileText
              className="size-8 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="truncate text-body-md font-semibold text-foreground">
                {resume.name}
              </p>
              <p className="text-body-sm text-muted-foreground">
                {getFileDetails(resume)}
              </p>
            </div>
          </div>
          <div
            role="img"
            aria-label={`Placeholder preview of ${resume.name}`}
            className="flex h-48 flex-col gap-3 rounded-lg border border-border bg-muted p-4"
          >
            <div className="h-4 w-1/3 rounded bg-border" />
            <div className="resume-preview-lines flex-1 rounded" />
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <Button
              variant="ghost"
              size="sm"
              href={resume.attachmentUrl as Route}
              target="_blank"
              rel="noopener noreferrer"
              leadingIcon={<Eye className="size-4" />}
            >
              Preview Resume
            </Button>
            <Button
              variant="ghost"
              size="sm"
              loading={isDownloading}
              leadingIcon={<Download className="size-4" />}
              onClick={() => downloadResume(resume)}
            >
              Download Resume
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-start gap-2 rounded-lg border border-dashed border-border p-4">
          <p className="text-body-md font-semibold text-foreground">
            No resume attached
          </p>
          <p className="text-body-sm text-muted-foreground">
            {applicantName} applied without a resume.
          </p>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => toast.info(ACTION_NOT_AVAILABLE_MESSAGE)}
          >
            Request resume
          </Button>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
        <span className="flex min-w-0 flex-col">
          <span className="text-body-sm font-medium text-foreground">
            Cover letter
          </span>
          <span className="truncate text-caption text-muted-foreground">
            {coverLetter
              ? [coverLetter.name, getFileDetails(coverLetter)]
                  .filter(Boolean)
                  .join(" · ")
              : "Not provided"}
          </span>
        </span>
        {coverLetter && (
          <Button
            variant="tertiary"
            size="sm"
            href={coverLetter.attachmentUrl as Route}
            target="_blank"
            rel="noopener noreferrer"
            leadingIcon={<ExternalLink className="size-4" />}
          >
            Open
          </Button>
        )}
      </div>
    </CandidateSectionCard>
  );
}
