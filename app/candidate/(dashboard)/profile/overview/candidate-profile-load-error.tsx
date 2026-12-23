"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { Button, Card } from "@/components/ui";

interface CandidateProfileLoadErrorProps {
  message: string;
}

export function CandidateProfileLoadError({
  message,
}: CandidateProfileLoadErrorProps) {
  const router = useRouter();
  const [isRetrying, startRetry] = useTransition();

  return (
    <Card padded="md" className="flex flex-col items-start gap-3">
      <p role="alert" className="text-body-md text-destructive">
        Your profile couldn&apos;t be loaded. {message}
      </p>
      <Button
        onClick={() => startRetry(() => router.refresh())}
        loading={isRetrying}
      >
        Try Again
      </Button>
    </Card>
  );
}
