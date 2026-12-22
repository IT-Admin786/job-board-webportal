import type { ReactNode } from "react";

import { Button, Skeleton } from "@/components/ui";

import { CandidateProfileSectionCard } from "./candidate-profile-section-card";

export const DOCUMENTS_CARD_ACTION_CLASSES = "px-0 text-body-md font-semibold";

interface CandidateProfileDocumentsCardProps {
  title: string;
  /** Hidden while the documents load or after they fail to load. */
  action?: ReactNode;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  children: ReactNode;
}

export function CandidateProfileDocumentsCard({
  title,
  action,
  isLoading,
  isError,
  onRetry,
  children,
}: CandidateProfileDocumentsCardProps) {
  const renderContent = () => {
    if (isLoading) {
      return <Skeleton className="h-16 w-full" />;
    }

    if (isError) {
      return (
        <div className="flex flex-col items-start gap-2">
          <p className="text-body-sm text-muted-foreground">
            Your documents couldn&apos;t be loaded.
          </p>
          <Button size="sm" variant="tertiary" onClick={onRetry}>
            Try again
          </Button>
        </div>
      );
    }

    return children;
  };

  return (
    <CandidateProfileSectionCard
      title={title}
      action={isLoading || isError ? undefined : action}
    >
      {renderContent()}
    </CandidateProfileSectionCard>
  );
}
