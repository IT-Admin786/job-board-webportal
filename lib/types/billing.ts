export enum BillingCycle {
  MONTHLY = "MONTHLY",
  ANNUAL = "ANNUAL",
}

export enum BillingPlanAction {
  CURRENT = "CURRENT",
  UPGRADE = "UPGRADE",
  CONTACT_SALES = "CONTACT_SALES",
}

export type PlanFeatureValue = string | boolean;

export interface PlanFeature {
  label: string;
  free: PlanFeatureValue;
  growth: PlanFeatureValue;
  enterprise: PlanFeatureValue;
}

export interface PlanFeatureSection {
  section: string;
  features: PlanFeature[];
}

export interface BillingPlan {
  name: string;
  price: Record<BillingCycle, string>;
  priceSuffix?: string;
  note: Record<BillingCycle, string>;
  includedFeatures: string[];
  excludedFeatures: string[];
  action: BillingPlanAction;
  ctaLabel: string;
  highlightLabel?: string;
}
