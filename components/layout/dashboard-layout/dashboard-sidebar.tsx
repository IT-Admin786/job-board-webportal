"use client";

import { Logo } from "@/components/layout/logo";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui";

import { PATHS } from "@/lib/constants";
import type { DashboardNavItem } from "@/lib/types";
import { DashboardNavLinks } from "./dashboard-nav-links";

interface DashboardSidebarProps {
  navItems: DashboardNavItem[];
  navLabel: string;
}

export function DashboardSidebar({
  navItems,
  navLabel,
}: DashboardSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader className="px-3 pt-5 pb-4">
        <Logo href={PATHS.HOME} className="px-3" />
      </SidebarHeader>

      <SidebarSeparator className="mx-3 bg-border-subtle" />

      <SidebarContent className="px-3 py-4">
        <nav aria-label={navLabel}>
          <DashboardNavLinks navItems={navItems} />
        </nav>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}
