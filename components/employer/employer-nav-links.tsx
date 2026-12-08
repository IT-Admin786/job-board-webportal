"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui";

import { EMPLOYER_NAV_ITEMS } from "@/lib/constants";

export function EmployerNavLinks() {
  const pathname = usePathname();
  const { isMobile, setOpenMobile } = useSidebar();

  return (
    <SidebarMenu>
      {EMPLOYER_NAV_ITEMS.map(({ label, href, icon: Icon }) => {
        const isActive = pathname.startsWith(href);
        const isCurrentPage = pathname === href;

        return (
          <SidebarMenuItem key={href}>
            <SidebarMenuButton
              asChild
              isActive={isActive}
              className="h-auto gap-3 px-3 py-2.5 text-body-md font-medium"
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
