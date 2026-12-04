"use client";

import { TabsList, TabsTrigger } from "@/components/ui";

import { CANDIDATE_APPLICATION_TABS } from "@/lib/constants";
import type { ApiCandidateApplicationStatusCounts } from "@/lib/schemas";

interface CandidateApplicationStatusTabsProps {
  counts?: ApiCandidateApplicationStatusCounts;
}

/** Must be rendered inside the `Tabs` that holds the selected status. */
export function CandidateApplicationStatusTabs({
  counts,
}: CandidateApplicationStatusTabsProps) {
  return (
    <TabsList aria-label="Filter applications by status">
      {CANDIDATE_APPLICATION_TABS.map(({ value, label }) => (
        <TabsTrigger key={value} value={value}>
          {label}
          {counts && (
            <span className="rounded-sm bg-muted px-1.5 text-label-sm text-muted-foreground group-data-[state=active]:bg-primary-subtle group-data-[state=active]:text-primary">
              {counts[value]}
            </span>
          )}
        </TabsTrigger>
      ))}
    </TabsList>
  );
}
