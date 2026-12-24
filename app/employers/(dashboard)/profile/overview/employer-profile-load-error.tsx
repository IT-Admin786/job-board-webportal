"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { Button } from "@/components/ui";

interface EmployerProfileLoadErrorProps {
  /** What failed, such as "Your jobs couldn't be loaded." */
  title: string;
  message: string;
}

export function EmployerProfileLoadError({
  title,
  message,
}: EmployerProfileLoadErrorProps) {
  const router = useRouter();
  const [isRetrying, startRetry] = useTransition();

  return (
    <div className="flex flex-col items-start gap-3">
      <p role="alert" className="text-body-sm text-destructive">
        {title} {message}
      </p>
      <Button
        size="sm"
        variant="tertiary"
        loading={isRetrying}
        onClick={() => startRetry(() => router.refresh())}
      >
        Try Again
      </Button>
    </div>
  );
}
