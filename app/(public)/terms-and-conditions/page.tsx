import type { Metadata } from "next";

import { Button, Card, CardHeader } from "@/components/ui";

import { PATHS } from "@/lib/constants";
import { TermsAndConditions } from "./terms-and-conditions";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "The terms that govern your use of Rolenaro, including accounts, job applications, notifications, and data use.",
};

export default function TermsAndConditionsPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <TermsAndConditions />

      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="muted"
        layout="banner"
        aria-label="Questions about these terms"
        className="print:hidden"
      >
        <div className="mx-auto flex max-w-content flex-col items-center gap-3 text-center">
          <CardHeader>Have questions about our Terms?</CardHeader>
          <p className="max-w-lg text-body-md text-muted-foreground">
            Our support team is here to help clarify any clause.
          </p>
          <Button href={PATHS.CONTACT}>Contact Support</Button>
        </div>
      </Card>
    </main>
  );
}
