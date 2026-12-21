"use client";

import { Plus } from "lucide-react";
import type { ReactNode } from "react";

import { DashboardLayout } from "@/components/layout";
import { Button } from "@/components/ui";

import { EMPLOYER_NAV_ITEMS, PATHS } from "@/lib/constants";
import { DashboardScopeEnum } from "@/lib/types";

interface EmployerLayoutProps {
  children: ReactNode;
  defaultSidebarOpen?: boolean;
}

export function EmployerLayout({
  children,
  defaultSidebarOpen,
}: EmployerLayoutProps) {
  return (
    <DashboardLayout
      scope={DashboardScopeEnum.EMPLOYER}
      navItems={EMPLOYER_NAV_ITEMS}
      navLabel="Employer sections"
      defaultSidebarOpen={defaultSidebarOpen}
      actions={
        <Button
          href={PATHS.EMPLOYER.POST_JOB}
          size="sm"
          leadingIcon={<Plus className="size-4" />}
          className="hidden sm:inline-flex"
        >
          Post a Job
        </Button>
      }
    >
      {children}
    </DashboardLayout>
  );
}
