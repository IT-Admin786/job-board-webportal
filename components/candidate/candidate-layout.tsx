"use client";

import { Search } from "lucide-react";
import type { ReactNode } from "react";

import { DashboardLayout } from "@/components/layout";
import { Button } from "@/components/ui";

import { CANDIDATE_PROFILE_NAV_ITEMS, PATHS } from "@/lib/constants";
import { DashboardScopeEnum } from "@/lib/types";

interface CandidateLayoutProps {
  children: ReactNode;
  defaultSidebarOpen?: boolean;
}

export function CandidateLayout({
  children,
  defaultSidebarOpen,
}: CandidateLayoutProps) {
  return (
    <DashboardLayout
      scope={DashboardScopeEnum.CANDIDATE}
      navItems={CANDIDATE_PROFILE_NAV_ITEMS}
      navLabel="Profile sections"
      defaultSidebarOpen={defaultSidebarOpen}
      actions={
        <Button
          href={PATHS.JOBS.LIST}
          size="sm"
          leadingIcon={<Search className="size-4" />}
          className="hidden sm:inline-flex"
        >
          Find Jobs
        </Button>
      }
    >
      {children}
    </DashboardLayout>
  );
}
