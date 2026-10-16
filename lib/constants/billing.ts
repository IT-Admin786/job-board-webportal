import {
  BillingCycle,
  BillingPlanAction,
  type BillingPlan,
  type FaqItem,
  type PlanFeatureSection,
} from "@/lib/types";

export const BILLING_CURRENT_PLAN_NAME = "Free Plan";

export const BILLING_ANNUAL_DISCOUNT_LABEL = "Save 20%";

export const BILLING_PLANS: BillingPlan[] = [
  {
    name: "Free",
    price: { [BillingCycle.MONTHLY]: "$0", [BillingCycle.ANNUAL]: "$0" },
    priceSuffix: "/ month",
    note: {
      [BillingCycle.MONTHLY]: "Forever",
      [BillingCycle.ANNUAL]: "Forever",
    },
    includedFeatures: [
      "1 active job posting",
      "Up to 10 applicants per job",
      "Basic applicant tracking",
      "Standard job visibility",
    ],
    excludedFeatures: [
      "Screening questions",
      "Analytics & reporting",
      "Priority support",
      "Featured job placement",
    ],
    action: BillingPlanAction.CURRENT,
    ctaLabel: "Current Plan",
  },
  {
    name: "Growth",
    price: { [BillingCycle.MONTHLY]: "$49", [BillingCycle.ANNUAL]: "$39" },
    priceSuffix: "/ month",
    note: {
      [BillingCycle.MONTHLY]: "billed monthly",
      [BillingCycle.ANNUAL]: "Annual: $39 / month · billed $468/year",
    },
    includedFeatures: [
      "10 active job postings",
      "Unlimited applicants",
      "Advanced applicant tracking",
      "Screening questions (up to 10)",
      "Analytics & performance reports",
      "Email + chat support",
      "Job category boosting",
    ],
    excludedFeatures: ["Dedicated account manager", "Custom branding"],
    action: BillingPlanAction.UPGRADE,
    ctaLabel: "Upgrade to Growth",
    highlightLabel: "Most Popular",
  },
  {
    name: "Enterprise",
    price: {
      [BillingCycle.MONTHLY]: "Custom",
      [BillingCycle.ANNUAL]: "Custom",
    },
    note: {
      [BillingCycle.MONTHLY]: "Contact us for pricing",
      [BillingCycle.ANNUAL]: "Contact us for pricing",
    },
    includedFeatures: [
      "Unlimited job postings",
      "Unlimited applicants",
      "Advanced applicant tracking",
      "Unlimited screening questions",
      "Full analytics suite",
      "Dedicated account manager",
      "Custom branding & white-label",
      "SLA & priority support",
      "API access",
      "Bulk import / export",
    ],
    excludedFeatures: [],
    action: BillingPlanAction.CONTACT_SALES,
    ctaLabel: "Contact Sales",
  },
];

export const BILLING_FEATURE_SECTIONS: PlanFeatureSection[] = [
  {
    section: "Job Postings",
    features: [
      {
        label: "Active job postings",
        free: "1",
        growth: "10",
        enterprise: "Unlimited",
      },
      {
        label: "Job visibility",
        free: "Standard",
        growth: "Boosted",
        enterprise: "Featured",
      },
      {
        label: "Featured placement",
        free: false,
        growth: false,
        enterprise: true,
      },
    ],
  },
  {
    section: "Applicant Management",
    features: [
      {
        label: "Applicants per job",
        free: "10",
        growth: "Unlimited",
        enterprise: "Unlimited",
      },
      {
        label: "Applicant tracking",
        free: "Basic",
        growth: "Advanced",
        enterprise: "Advanced",
      },
      {
        label: "Screening questions",
        free: false,
        growth: "Up to 10",
        enterprise: "Unlimited",
      },
      {
        label: "Pipeline management",
        free: false,
        growth: true,
        enterprise: true,
      },
    ],
  },
  {
    section: "Analytics",
    features: [
      {
        label: "Performance reports",
        free: false,
        growth: true,
        enterprise: true,
      },
      {
        label: "Applicant source tracking",
        free: false,
        growth: true,
        enterprise: true,
      },
      {
        label: "Custom dashboards",
        free: false,
        growth: false,
        enterprise: true,
      },
    ],
  },
  {
    section: "Support",
    features: [
      { label: "Email support", free: true, growth: true, enterprise: true },
      { label: "Chat support", free: false, growth: true, enterprise: true },
      {
        label: "Dedicated account manager",
        free: false,
        growth: false,
        enterprise: true,
      },
      { label: "SLA guarantee", free: false, growth: false, enterprise: true },
    ],
  },
];

export const BILLING_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Can I change my plan at any time?",
    answer:
      "Yes. You can upgrade, downgrade, or cancel your plan at any time from this page. Changes take effect immediately and billing is prorated.",
  },
  {
    question: "What happens to my jobs if I downgrade?",
    answer:
      "Active jobs above your new plan's limit will be paused automatically. You can reactivate them by upgrading again or removing other active listings.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "We offer a 14-day refund on first-time Growth plan subscriptions. Downgrades and cancellations are not eligible for partial-month refunds.",
  },
  {
    question: "Is there a free trial for Growth?",
    answer:
      "New accounts get a 14-day free trial of the Growth plan with no credit card required. After the trial ends, you'll be moved to the Free plan unless you subscribe.",
  },
];
