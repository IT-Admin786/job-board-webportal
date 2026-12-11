"use client";

import { RotateCw } from "lucide-react";

import { Button, Card } from "@/components/ui";

import { PATHS } from "@/lib/constants";

interface SchoolDetailErrorProps {
  unstable_retry: () => void;
}

export default function SchoolDetailError({
  unstable_retry,
}: SchoolDetailErrorProps) {
  return (
    <main className="flex min-h-screen flex-1 items-center justify-center bg-background p-6">
      <Card align="center" className="max-w-content" role="alert">
        <h1 className="text-heading-lg font-bold text-foreground">
          We couldn&apos;t load this school
        </h1>
        <p className="text-body-md text-muted-foreground">
          Something went wrong on our side. Try again in a moment.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            onClick={() => unstable_retry()}
            leadingIcon={<RotateCw size={16} aria-hidden="true" />}
          >
            Try again
          </Button>
          <Button href={PATHS.SCHOOLS.LIST} variant="secondary">
            Explore Schools
          </Button>
        </div>
      </Card>
    </main>
  );
}
