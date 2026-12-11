"use client";

import { CloudAlert, RotateCw } from "lucide-react";
import Link from "next/link";
import { useEffect, useTransition } from "react";

import { Button } from "@/components/ui";

import { PATHS } from "@/lib/constants";
import { debugLog } from "@/lib/utils";
import { SchoolStatusMessage } from "./school-status-message";

interface SchoolDetailErrorProps {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}

export default function SchoolDetailError({
  error,
  unstable_retry,
}: SchoolDetailErrorProps) {
  const [isRetrying, startRetry] = useTransition();

  useEffect(() => {
    debugLog.error(error);
  }, [error]);

  return (
    <SchoolStatusMessage
      tone="danger"
      icon={<CloudAlert size={32} aria-hidden="true" />}
      eyebrow="Temporary problem"
      breadcrumbLabel="Something went wrong"
      title="We couldn't load this school"
      description="Something went wrong on our side, not yours. Please try again in a moment."
      actions={
        <>
          <Button
            onClick={() => startRetry(unstable_retry)}
            loading={isRetrying}
            leadingIcon={<RotateCw size={16} aria-hidden="true" />}
          >
            {isRetrying ? "Trying again…" : "Try again"}
          </Button>
          <Button href={PATHS.SCHOOLS.LIST} variant="secondary">
            Browse all schools
          </Button>
        </>
      }
    >
      <p role="status" className="text-body-sm text-muted-foreground">
        {isRetrying ? (
          "Loading the school again…"
        ) : (
          <>
            If this keeps happening,{" "}
            <Link
              href={PATHS.CONTACT}
              className="font-medium text-primary hover:underline"
            >
              contact us
            </Link>
            {error.digest ? " and share the reference below." : "."}
          </>
        )}
      </p>
      {error.digest && (
        <p className="text-caption text-muted-foreground">
          Reference: <code className="font-mono">{error.digest}</code>
        </p>
      )}
    </SchoolStatusMessage>
  );
}
