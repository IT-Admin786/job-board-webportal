"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui";

import type { DashboardNavItem } from "@/lib/types";

const NAV_BUTTON_CLASSES = "h-auto gap-3 px-3 py-2.5 text-body-md font-medium";

interface DashboardNavLinksProps {
  navItems: DashboardNavItem[];
}

export function DashboardNavLinks({ navItems }: DashboardNavLinksProps) {
  const pathname = usePathname();
  const { isMobile, setOpenMobile } = useSidebar();

  return (
    <SidebarMenu>
      {navItems.map(({ label, href, icon: Icon }) => {
        if (href === undefined) {
          return (
            <SidebarMenuItem key={label}>
              <SidebarMenuButton disabled className={NAV_BUTTON_CLASSES}>
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        }

        const isActive = pathname.startsWith(href);
        const isCurrentPage = pathname === href;

        return (
          <SidebarMenuItem key={label}>
            <SidebarMenuButton
              asChild
              isActive={isActive}
              className={NAV_BUTTON_CLASSES}
            >
              <Link
                href={href}
                aria-current={isCurrentPage ? "page" : undefined}
                onClick={(event) => {
                  const isUnmodifiedPrimaryClick =
                    event.button === 0 &&
                    !event.metaKey &&
                    !event.ctrlKey &&
                    !event.shiftKey &&
                    !event.altKey;

                  if (isCurrentPage && isUnmodifiedPrimaryClick) {
                    event.preventDefault();
                  }

                  if (isMobile) {
                    setOpenMobile(false);
                  }
                }}
              >
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}
