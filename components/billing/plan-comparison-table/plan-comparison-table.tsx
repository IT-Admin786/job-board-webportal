import { Fragment } from "react";

import { PlanFeatureValue } from "@/components/billing/plan-feature-value";
import { Button } from "@/components/ui";

import { BILLING_FEATURE_SECTIONS } from "@/lib/constants";

export function PlanComparisonTable() {
  return (
    <section aria-labelledby="compare-features" className="flex flex-col gap-4">
      <h2
        id="compare-features"
        className="text-center text-heading-lg font-bold"
      >
        Compare All Features
      </h2>
      <div className="overflow-hidden rounded-lg border border-border">
        <table className="w-full text-body-md">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th scope="col" className="px-4 py-3 text-left font-medium">
                Feature
              </th>
              <th scope="col" className="px-4 py-3 text-center font-medium">
                Free
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-center font-medium text-primary"
              >
                Growth
              </th>
              <th scope="col" className="px-4 py-3 text-center font-medium">
                Enterprise
              </th>
            </tr>
          </thead>
          <tbody>
            {BILLING_FEATURE_SECTIONS.map(({ section, features }) => (
              <Fragment key={section}>
                <tr className="border-b border-border bg-primary/5">
                  <th
                    scope="colgroup"
                    colSpan={4}
                    className="px-4 py-2 text-left text-label-sm font-semibold uppercase text-primary"
                  >
                    {section}
                  </th>
                </tr>
                {features.map((feature) => (
                  <tr
                    key={feature.label}
                    className="border-b border-border last:border-b-0"
                  >
                    <th scope="row" className="px-4 py-3 text-left font-normal">
                      {feature.label}
                    </th>
                    <td className="px-4 py-3 text-center">
                      <PlanFeatureValue value={feature.free} />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <PlanFeatureValue value={feature.growth} />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <PlanFeatureValue value={feature.enterprise} />
                    </td>
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
        <div className="flex justify-end gap-3 border-t border-border p-4">
          <Button variant="secondary" disabled>
            Current Plan
          </Button>
          <Button>Upgrade</Button>
          <Button className="bg-foreground text-background hover:bg-foreground/90">
            Contact Sales
          </Button>
        </div>
      </div>
    </section>
  );
}
