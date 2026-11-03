"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/layout";

import { EMPLOYER_NAV_ITEMS, PATHS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function EmployerSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-sidebar shrink-0 flex-col gap-4 border-r border-border bg-card px-3 py-5 lg:flex">
      <Logo href={PATHS.HOME} className="px-3" />

      <nav
        aria-label="Employer sections"
        className="border-t border-border-subtle pt-4"
      >
        <ul className="flex flex-col gap-1" role="list">
          {EMPLOYER_NAV_ITEMS.map(({ label, href, icon: Icon }) => {
            const isActive = pathname.startsWith(href);

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-body-md font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
                    isActive &&
                      "bg-primary-subtle font-semibold text-primary hover:bg-primary-subtle hover:text-primary",
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
