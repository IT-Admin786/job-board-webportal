"use client";

import { LogOut } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui";

import { PATHS } from "@/lib/constants";
import { DashboardScopeEnum, type DashboardNavItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useAuth, useSignOut } from "@/hooks";
import { DashboardNavLinks } from "./dashboard-nav-links";

interface DashboardSidebarProps {
  scope: DashboardScopeEnum;
  navItems: DashboardNavItem[];
  navLabel: string;
}

export function DashboardSidebar({
  scope,
  navItems,
  navLabel,
}: DashboardSidebarProps) {
  const contact = useAuth({ key: "contact" });
  const { signOut, isSigningOut } = useSignOut();
  const { state, isMobile } = useSidebar();
  const showSignOut = scope === DashboardScopeEnum.EMPLOYER && contact != null;
  const isIconOnly = state === "collapsed" && !isMobile;

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className={cn("px-3 pt-5 pb-4", isIconOnly && "px-2")}>
        <Logo
          href={PATHS.HOME}
          className={isIconOnly ? "self-center" : "px-3"}
          wordmarkClassName={isIconOnly ? "hidden" : undefined}
        />
      </SidebarHeader>

      <SidebarSeparator
        className={cn("mx-3 bg-border-subtle", isIconOnly && "mx-2")}
      />

      <SidebarContent className={cn("px-3 py-4", isIconOnly && "px-2")}>
        <nav aria-label={navLabel}>
          <DashboardNavLinks navItems={navItems} />
        </nav>
      </SidebarContent>

      {showSignOut && (
        <>
          <SidebarSeparator
            className={cn("mx-3 bg-border-subtle", isIconOnly && "mx-2")}
          />
          <SidebarFooter className={cn("px-3 py-4", isIconOnly && "px-2")}>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={signOut}
                  disabled={isSigningOut}
                  tooltip="Sign Out"
                  className="h-auto gap-3 px-3 py-2.5 text-body-md font-medium"
                >
                  <LogOut aria-hidden="true" />
                  <span>Sign Out</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </>
      )}

      <SidebarRail />
    </Sidebar>
  );
}
