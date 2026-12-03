"use client";

import { EmployerNavLinks } from "@/components/employer/employer-nav-links";
import { Logo } from "@/components/layout";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui";

import { PATHS } from "@/lib/constants";

export function EmployerSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="px-3 pt-5 pb-4">
        <Logo href={PATHS.HOME} className="px-3" />
      </SidebarHeader>

      <SidebarSeparator className="mx-3 bg-border-subtle" />

      <SidebarContent className="px-3 py-4">
        <nav aria-label="Employer sections">
          <EmployerNavLinks />
        </nav>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}
