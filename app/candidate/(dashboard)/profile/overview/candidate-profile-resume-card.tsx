import { Card, CardTitle, Skeleton } from "@/components/ui";

import { DateFormat } from "@/lib/constants";
import type { ApiContactDocument } from "@/lib/schemas";
import { safeDateFormat } from "@/lib/utils";

interface CandidateProfileResumeCardProps {
  resume?: ApiContactDocument;
  isLoading: boolean;
  isError: boolean;
}

export function CandidateProfileResumeCard({
  resume,
  isLoading,
  isError,
}: CandidateProfileResumeCardProps) {
  if (!isLoading && !isError && resume === undefined) {
    return null;
  }

  return (
    <Card as="section" padded="md">
      <CardTitle as="h2" size="md">
        Resume &amp; Documents
      </CardTitle>
      {isLoading && <Skeleton className="mt-4 h-16 w-full" />}
      {!isLoading && isError && (
        <p className="mt-4 text-body-sm text-destructive">
          Your resume couldn&apos;t be loaded. Refresh the page to try again.
        </p>
      )}
      {!isLoading && !isError && resume !== undefined && (
        <div className="mt-4 flex flex-col gap-1 rounded-md border border-border p-3">
          <span className="truncate text-body-sm font-medium text-foreground">
            {resume.fileName}
          </span>
          <span className="text-caption text-muted-foreground">
            Uploaded {safeDateFormat(resume.createdAt, DateFormat.MEDIUM_DATE)}
          </span>
        </div>
      )}
    </Card>
  );
}
