"use client";

import { usePathname } from "next/navigation";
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
  /** Pages that start with the sidebar collapsed; leaving them restores the user's choice. */
  isSidebarCollapsedOn?: (pathname: string) => boolean;
}

/** Collapsible sidebar, top bar and content area shared by the employer and candidate dashboards. */
export function DashboardLayout({
  children,
  scope,
  navItems,
  navLabel,
  actions,
  defaultSidebarOpen = true,
  isSidebarCollapsedOn,
}: DashboardLayoutProps) {
  const pathname = usePathname();
  const isCollapsedPage = isSidebarCollapsedOn?.(pathname) ?? false;
  const [preferredSidebarOpen, setPreferredSidebarOpen] =
    useState(defaultSidebarOpen);
  const [isSidebarOpen, setIsSidebarOpen] = useState(
    defaultSidebarOpen && !isCollapsedPage,
  );
  const [wasCollapsedPage, setWasCollapsedPage] = useState(isCollapsedPage);

  if (wasCollapsedPage !== isCollapsedPage) {
    setWasCollapsedPage(isCollapsedPage);
    setIsSidebarOpen(preferredSidebarOpen && !isCollapsedPage);
  }

  const handleSidebarOpenChange = useCallback(
    (open: boolean) => {
      setIsSidebarOpen(open);
      if (!isCollapsedPage) {
        setPreferredSidebarOpen(open);
        document.cookie = `${SIDEBAR_SCOPE_COOKIE_NAME}=${scope}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}; samesite=lax`;
      }
    },
    [scope, isCollapsedPage],
  );

  return (
    <SidebarProvider
      open={isSidebarOpen}
      onOpenChange={handleSidebarOpenChange}
      persistOpenState={!isCollapsedPage}
      className="bg-background"
    >
      <DashboardSidebar scope={scope} navItems={navItems} navLabel={navLabel} />

      <SidebarInset>
        <DashboardTopBar scope={scope} navItems={navItems} actions={actions} />
        <main className="flex-1 bg-background">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
