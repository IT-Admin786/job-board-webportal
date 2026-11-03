"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { toast } from "sonner";

import { DashboardStatCard } from "@/components/employer";

import { getEmployerDashboardSummary } from "@/lib/api";
import { EMPLOYER_DASHBOARD_STATS } from "@/lib/constants";

export function DashboardSummary() {
  const {
    data: summary,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["employer-dashboard-summary"],
    queryFn: async () => {
      const response = await getEmployerDashboardSummary();

      if (!response.success) {
        throw new Error(String(response.message));
      }

      return response.data;
    },
  });

  useEffect(() => {
    if (isError) {
      toast.error(
        "The summary couldn't be loaded. Refresh the page to try again.",
      );
    }
  }, [isError]);

  return (
    <section aria-label="Summary" className="flex flex-col gap-2 p-4">
      <ul
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
        role="list"
      >
        {EMPLOYER_DASHBOARD_STATS.map(({ key, label, icon, iconClassName }) => (
          <li key={key}>
            <DashboardStatCard
              label={label}
              value={summary?.[key]}
              icon={icon}
              iconClassName={iconClassName}
              isLoading={isPending}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
