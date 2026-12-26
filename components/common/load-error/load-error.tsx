"use client";

import { CircleAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { Button, Card } from "@/components/ui";

interface LoadErrorProps {
  /** What failed, such as "Your profile couldn't be loaded". */
  title: string;
  /** The API message; a generic hint is shown when it is empty. */
  message: string;
  /** "card" stands in for a whole section; "inline" sits inside a card that is already shown. */
  variant?: "card" | "inline";
}

export function LoadError({
  title,
  message,
  variant = "card",
}: LoadErrorProps) {
  const router = useRouter();
  const [isRetrying, startRetry] = useTransition();
  const description =
    message === "" ? "Check your connection and try again." : message;
  const retryButton = (
    <Button
      size="sm"
      variant={variant === "inline" ? "tertiary" : "primary"}
      loading={isRetrying}
      onClick={() => startRetry(() => router.refresh())}
    >
      Try Again
    </Button>
  );

  if (variant === "inline") {
    return (
      <div className="flex flex-col items-start gap-3">
        <p role="alert" className="text-body-sm text-destructive">
          {title}. {description}
        </p>
        {retryButton}
      </div>
    );
  }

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
          {title}
        </h2>
        <p className="text-body-sm text-muted-foreground">{description}</p>
      </div>
      {retryButton}
    </Card>
  );
}
