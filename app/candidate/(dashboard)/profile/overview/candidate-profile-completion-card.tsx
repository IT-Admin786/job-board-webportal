import { Card, CardTitle, Skeleton } from "@/components/ui";

interface CandidateProfileCompletionCardProps {
  completionPercent: number;
  /** The percentage depends on the documents request; it's shown only once that succeeds. */
  isLoading: boolean;
  isError: boolean;
}

export function CandidateProfileCompletionCard({
  completionPercent,
  isLoading,
  isError,
}: CandidateProfileCompletionCardProps) {
  return (
    <Card as="section" padded="md">
      <CardTitle as="h2" size="md">
        Profile Completion
      </CardTitle>
      {isLoading && <Skeleton className="mt-4 h-2 w-full" />}
      {!isLoading && isError && (
        <p className="mt-4 text-body-sm text-destructive">
          Your profile completion couldn&apos;t be checked. Refresh the page to
          try again.
        </p>
      )}
      {!isLoading && !isError && (
        <div className="mt-4 flex items-center gap-3">
          <progress
            value={completionPercent}
            max={100}
            aria-label="Profile completion"
            className="h-2 flex-1 appearance-none overflow-hidden rounded-full border-0 bg-secondary progress-track:bg-secondary progress-value:rounded-full progress-value:bg-primary"
          />
          <span className="text-body-sm font-medium whitespace-nowrap text-muted-foreground">
            {completionPercent}% Complete
          </span>
        </div>
      )}
    </Card>
  );
}
