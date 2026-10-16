import { ExternalLink } from "lucide-react";
import type { Metadata } from "next";

import { BillingPlans, PlanComparisonTable } from "@/components/billing";
import { FaqAccordion } from "@/components/common";
import { Button } from "@/components/ui";

import { BILLING_CURRENT_PLAN_NAME, BILLING_FAQ_ITEMS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Billing & Plans",
  description:
    "Scale your hiring as you grow. Upgrade, downgrade, or cancel anytime.",
};

export default function BillingPage() {
  return (
    <main className="mx-auto flex w-full max-w-content flex-col gap-8 px-4 py-6 md:px-6 md:py-8">
      <header className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-heading-lg font-bold">Billing &amp; Plans</h1>
          <p className="text-body-md text-muted-foreground">
            Scale your hiring as you grow. Upgrade, downgrade, or cancel
            anytime.
          </p>
        </div>
        <div className="flex flex-col items-end gap-1 text-body-md">
          <p className="text-muted-foreground">
            Currently on:{" "}
            <span className="font-medium text-foreground">
              {BILLING_CURRENT_PLAN_NAME}
            </span>
          </p>
          <Button
            variant="link"
            size="sm"
            trailingIcon={<ExternalLink size={12} aria-hidden="true" />}
          >
            View Invoices
          </Button>
        </div>
      </header>

      <BillingPlans />

      <PlanComparisonTable />

      <section aria-labelledby="billing-faq" className="flex flex-col gap-4">
        <h2 id="billing-faq" className="text-center text-heading-lg font-bold">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={BILLING_FAQ_ITEMS} />
      </section>
    </main>
  );
}
