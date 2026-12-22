"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

import { Logo } from "@/components/layout/logo";
import {
  NotificationsMenu,
  ProfileMenu,
} from "@/components/layout/site-header";
import {
  SidebarTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  useSidebar,
} from "@/components/ui";

import { PATHS, SIDEBAR_HOVER_OPEN_DELAY_MS } from "@/lib/constants";
import { DashboardScopeEnum, type DashboardNavItem } from "@/lib/types";
import { useAuth, useSignOut } from "@/hooks";

interface DashboardTopBarProps {
  scope: DashboardScopeEnum;
  navItems: DashboardNavItem[];
  actions?: ReactNode;
}

export function DashboardTopBar({
  scope,
  navItems,
  actions,
}: DashboardTopBarProps) {
  const pathname = usePathname();
  const contact = useAuth({ key: "contact" });
  const { signOut } = useSignOut();
  const { open, isMobile, setOpen } = useSidebar();
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const cancelHoverOpen = () => clearTimeout(hoverTimeoutRef.current);

  useEffect(() => () => clearTimeout(hoverTimeoutRef.current), [pathname]);

  const openSidebarOnHover = () => {
    if (open || isMobile) {
      return;
    }
    hoverTimeoutRef.current = setTimeout(
      () => setOpen(true),
      SIDEBAR_HOVER_OPEN_DELAY_MS,
    );
  };

  const pageTitle = navItems.find(({ href }) =>
    pathname.startsWith(href),
  )?.label;

  return (
    <header className="sticky top-0 z-20 flex h-header items-center justify-between gap-4 border-b border-border bg-card px-4 md:px-8">
      <div className="flex min-w-0 items-center gap-2 sm:gap-4">
        <Tooltip>
          <TooltipTrigger asChild>
            <SidebarTrigger
              onMouseEnter={openSidebarOnHover}
              onMouseLeave={cancelHoverOpen}
              onClick={cancelHoverOpen}
            />
          </TooltipTrigger>
          <TooltipContent side="bottom">Toggle sidebar (Ctrl+B)</TooltipContent>
        </Tooltip>
        <Logo href={PATHS.HOME} className="hidden sm:inline-flex lg:hidden" />
        {pageTitle !== undefined && (
          <h1 className="truncate text-heading-sm font-semibold text-foreground lg:text-heading-lg">
            {pageTitle}
          </h1>
        )}
      </div>

      <div className="flex items-center gap-3">
        {contact != null && (
          <>
            <NotificationsMenu />
            {scope !== DashboardScopeEnum.EMPLOYER && (
              <ProfileMenu contact={contact} onSignOut={signOut} />
            )}
          </>
        )}
        {actions}
      </div>
    </header>
  );
}
