import { Check, X } from "lucide-react";

import type { PlanFeatureValue as PlanFeatureValueType } from "@/lib/types";

interface PlanFeatureValueProps {
  value: PlanFeatureValueType;
}

export function PlanFeatureValue({ value }: PlanFeatureValueProps) {
  if (typeof value === "string") {
    return <span className="text-body-md">{value}</span>;
  }

  return value ? (
    <Check size={16} aria-label="Included" className="mx-auto text-primary" />
  ) : (
    <X
      size={16}
      aria-label="Not included"
      className="mx-auto text-muted-foreground/40"
    />
  );
}
