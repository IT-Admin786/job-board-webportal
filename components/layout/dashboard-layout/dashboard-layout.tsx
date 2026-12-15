"use client";

import { useCallback, useState, type ReactNode } from "react";

import { SidebarInset, SidebarProvider } from "@/components/ui";

import {
  SIDEBAR_COOKIE_MAX_AGE,
  SIDEBAR_SCOPE_COOKIE_NAME,
} from "@/lib/constants";
import type { DashboardNavItem, DashboardScopeEnum } from "@/lib/types";
import { DashboardSidebar } from "./dashboard-sidebar";
import { DashboardTopBar } from "./dashboard-top-bar";

interface DashboardLayoutProps {
  children: ReactNode;
  scope: DashboardScopeEnum;
  navItems: DashboardNavItem[];
  navLabel: string;
  actions?: ReactNode;
  defaultSidebarOpen?: boolean;
}

/** Collapsible sidebar, top bar and content area shared by the employer and candidate dashboards. */
export function DashboardLayout({
  children,
  scope,
  navItems,
  navLabel,
  actions,
  defaultSidebarOpen = false,
}: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(defaultSidebarOpen);

  const handleSidebarOpenChange = useCallback(
    (open: boolean) => {
      setIsSidebarOpen(open);
      document.cookie = `${SIDEBAR_SCOPE_COOKIE_NAME}=${scope}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}; samesite=lax`;
    },
    [scope],
  );

  return (
    <SidebarProvider
      open={isSidebarOpen}
      onOpenChange={handleSidebarOpenChange}
      className="bg-background"
    >
      <DashboardSidebar navItems={navItems} navLabel={navLabel} />

      <SidebarInset>
        <DashboardTopBar navItems={navItems} actions={actions} />
        <main className="flex-1 bg-background">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
