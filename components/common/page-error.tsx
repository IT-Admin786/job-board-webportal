"use client";

import { TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui";

interface PageErrorProps {
  message: string;
}

export function PageError({ message }: PageErrorProps) {
  return (
    <div
      role="alert"
      className="flex min-h-screen w-full flex-col items-center justify-center gap-4 bg-background px-4 text-center"
    >
      <TriangleAlert className="size-10 text-destructive" aria-hidden="true" />
      <p className="max-w-md text-body-md text-foreground">{message}</p>
      <Button size="sm" onClick={() => window.location.reload()}>
        Try again
      </Button>
    </div>
  );
}
