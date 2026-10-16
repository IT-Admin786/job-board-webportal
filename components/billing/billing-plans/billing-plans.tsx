"use client";

import { useState } from "react";

import { PlanCard } from "@/components/billing/plan-card";
import { SwitchInput } from "@/components/common";
import { Badge } from "@/components/ui";

import { BILLING_ANNUAL_DISCOUNT_LABEL, BILLING_PLANS } from "@/lib/constants";
import { BillingCycle } from "@/lib/types";

export function BillingPlans() {
  const [cycle, setCycle] = useState(BillingCycle.MONTHLY);

  return (
    <section aria-label="Plans" className="flex flex-col gap-6">
      <div className="flex items-center justify-center gap-3">
        <SwitchInput
          aria-label="Bill annually"
          startLabel="Monthly"
          endLabel="Annual"
          checked={cycle === BillingCycle.ANNUAL}
          onCheckedChange={(isAnnual) =>
            setCycle(isAnnual ? BillingCycle.ANNUAL : BillingCycle.MONTHLY)
          }
        />
        <Badge tone="success">{BILLING_ANNUAL_DISCOUNT_LABEL}</Badge>
      </div>

      <ul className="grid grid-cols-1 gap-6 md:grid-cols-3" role="list">
        {BILLING_PLANS.map((plan) => (
          <li key={plan.name}>
            <PlanCard plan={plan} cycle={cycle} />
          </li>
        ))}
      </ul>
    </section>
  );
}
