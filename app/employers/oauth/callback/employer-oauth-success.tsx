"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";

import { Logo } from "@/components/layout";
import { Button, Card } from "@/components/ui";

import { PATHS } from "@/lib/constants";

export function EmployerOAuthSuccess() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted px-4 py-8">
      <Card
        padded="md"
        role="status"
        className="flex w-full max-w-md flex-col items-center gap-5"
      >
        <Logo href={PATHS.HOME} />
        <DotLottieReact
          src="/lottie/success.json"
          autoplay
          aria-hidden="true"
          className="size-24"
        />
        <hgroup className="flex flex-col gap-1 text-center">
          <h1 className="text-heading-lg font-bold text-foreground">
            You have been logged in
          </h1>
          <p className="text-body-md text-muted-foreground">
            Your employer account is ready to use.
          </p>
        </hgroup>
        <Button href={PATHS.EMPLOYER.DASHBOARD} fullWidth>
          Go to Dashboard
        </Button>
      </Card>
    </main>
  );
}
