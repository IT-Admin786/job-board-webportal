"use client";

import { CircleAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { Button, Card } from "@/components/ui";

interface CandidateDocumentsLoadErrorProps {
  message: string;
}

export function CandidateDocumentsLoadError({
  message,
}: CandidateDocumentsLoadErrorProps) {
  const router = useRouter();
  const [isRetrying, startRetry] = useTransition();

  return (
    <Card
      as="section"
      className="flex flex-col items-center gap-3 px-4 py-12 text-center"
    >
      <span
        aria-hidden="true"
        className="flex size-12 items-center justify-center rounded-full bg-destructive-subtle text-destructive"
      >
        <CircleAlert className="size-6" />
      </span>
      <div role="alert" className="flex flex-col gap-1">
        <h2 className="text-heading-sm font-semibold text-foreground">
          Your documents couldn&apos;t be loaded
        </h2>
        <p className="text-body-sm text-muted-foreground">
          {message === "" ? "Check your connection and try again." : message}
        </p>
      </div>
      <Button
        size="sm"
        loading={isRetrying}
        onClick={() => startRetry(() => router.refresh())}
      >
        Try again
      </Button>
    </Card>
  );
}
