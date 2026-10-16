import { Check, X } from "lucide-react";

import { Badge, Button, Card } from "@/components/ui";

import {
  BillingPlanAction,
  type BillingCycle,
  type BillingPlan,
} from "@/lib/types";
import { cn } from "@/lib/utils";

interface PlanCardProps {
  plan: BillingPlan;
  cycle: BillingCycle;
}

export function PlanCard({ plan, cycle }: PlanCardProps) {
  const isHighlighted = Boolean(plan.highlightLabel);

  return (
    <Card
      selected={isHighlighted}
      raised={isHighlighted}
      className="flex h-full flex-col gap-4"
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <h3
            className={cn(
              "text-body-md",
              isHighlighted
                ? "font-semibold text-primary"
                : "font-medium text-muted-foreground",
            )}
          >
            {plan.name}
          </h3>
          {plan.highlightLabel && (
            <Badge tone="primary">{plan.highlightLabel}</Badge>
          )}
        </div>
        <p className="text-heading-lg font-bold">
          {plan.price[cycle]}
          {plan.priceSuffix && (
            <span className="text-body-md font-normal text-muted-foreground">
              {" "}
              {plan.priceSuffix}
            </span>
          )}
        </p>
        <p className="text-caption text-muted-foreground">{plan.note[cycle]}</p>
      </div>

      <ul
        className="flex flex-1 flex-col gap-2 border-t border-border pt-4"
        role="list"
      >
        {plan.includedFeatures.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-body-md">
            <Check
              size={14}
              aria-hidden="true"
              className="shrink-0 text-primary"
            />
            {feature}
          </li>
        ))}
        {plan.excludedFeatures.map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-2 text-body-md text-muted-foreground/50 line-through"
          >
            <X size={14} aria-hidden="true" className="shrink-0" />
            <span>
              <span className="sr-only">Not included: </span>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <Button
        fullWidth
        variant={
          plan.action === BillingPlanAction.CURRENT ? "secondary" : "primary"
        }
        disabled={plan.action === BillingPlanAction.CURRENT}
        className={cn(
          plan.action === BillingPlanAction.CONTACT_SALES &&
            "bg-foreground text-background hover:bg-foreground/90",
        )}
      >
        {plan.ctaLabel}
      </Button>
    </Card>
  );
}
