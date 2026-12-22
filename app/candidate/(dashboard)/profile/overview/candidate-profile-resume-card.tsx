import { FolderOpen, Upload } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui";

import { getContactDocumentDownloadUrl } from "@/lib/api";
import { DateFormat, PATHS } from "@/lib/constants";
import type { ApiContactDocument } from "@/lib/schemas";
import { safeDateFormat } from "@/lib/utils";
import { CandidateProfileEmptyState } from "./candidate-profile-empty-state";
import { CandidateProfileSectionCard } from "./candidate-profile-section-card";

interface CandidateProfileResumeCardProps {
  resume?: ApiContactDocument;
}

export function CandidateProfileResumeCard({
  resume,
}: CandidateProfileResumeCardProps) {
  return (
    <CandidateProfileSectionCard
      title="Resume"
      action={
        resume !== undefined && (
          <Link
            href={PATHS.CANDIDATE.RESUME_AND_DOCUMENTS}
            className="text-body-md font-semibold text-primary hover:underline"
          >
            Update
          </Link>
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
            <Button href={PATHS.CANDIDATE.RESUME_AND_DOCUMENTS} size="sm">
              Upload Resume
            </Button>
          }
        />
      ) : (
        <a
          href={getContactDocumentDownloadUrl(resume.contactDocumentId)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Preview ${resume.fileName} (opens in a new tab)`}
          className="group -m-2 flex items-center gap-4 rounded-lg p-2 transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <span
            aria-hidden="true"
            className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary"
          >
            <FolderOpen className="size-7" />
          </span>
          <span className="flex min-w-0 flex-col gap-1">
            <span className="truncate text-body-md font-medium text-foreground group-hover:text-primary">
              {resume.fileName}
            </span>
            <span className="text-body-sm text-muted-foreground">
              {safeDateFormat(resume.createdAt, DateFormat.MEDIUM_DATE)}
            </span>
          </span>
        </a>
      )}
    </CandidateProfileSectionCard>
  );
}
