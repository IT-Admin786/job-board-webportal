"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { SETTINGS_TABS, TAB_TRIGGER_CLASSES } from "@/lib/constants";
import type { DashboardScopeEnum } from "@/lib/types";

interface SettingsNavProps {
  scope: DashboardScopeEnum;
}

/** The Settings page tabs; each tab is a link to its own route. */
export function SettingsNav({ scope }: SettingsNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Settings" className="border-b border-border">
      <ul className="-mb-px flex gap-6 overflow-x-auto">
        {SETTINGS_TABS[scope].map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`);

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                data-state={isActive ? "active" : "inactive"}
                className={TAB_TRIGGER_CLASSES}
              >
                <Icon className="size-4" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
