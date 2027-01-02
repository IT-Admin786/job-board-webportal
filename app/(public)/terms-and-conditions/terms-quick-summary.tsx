import { CircleHelp } from "lucide-react";
import Link from "next/link";

import { Card, CardTitle } from "@/components/ui";

import { PATHS, TERMS_QUICK_SUMMARY } from "@/lib/constants";

export function TermsQuickSummary() {
  return (
    <Card
      as="aside"
      aria-labelledby="terms-quick-summary-title"
      className="flex flex-col gap-3 xl:sticky xl:top-sticky-offset xl:w-64 xl:shrink-0 print:hidden"
    >
      <div>
        <CardTitle as="h2" size="sm" id="terms-quick-summary-title">
          Quick Summary
        </CardTitle>
        <p className="text-body-sm text-muted-foreground">
          Key points at a glance
        </p>
      </div>
      <ul className="flex list-disc flex-col gap-2 border-t border-border pt-3 pl-5 text-body-sm text-muted-foreground">
        {TERMS_QUICK_SUMMARY.map((item) => (
          <li key={item.label}>
            <span className="font-semibold text-foreground">{item.label}:</span>{" "}
            {item.description}
          </li>
        ))}
      </ul>
      <p className="flex items-center gap-2 rounded-md bg-muted px-3 py-2 text-caption text-muted-foreground">
        <CircleHelp aria-hidden="true" className="size-4 shrink-0" />
        <span>
          Need help?{" "}
          <Link href={PATHS.CONTACT} className="text-primary hover:underline">
            Contact support
          </Link>
        </span>
      </p>
    </Card>
  );
}
