"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { CANDIDATE_PROFILE_NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const NAV_ITEM_CLASSES =
  "block rounded-md px-4 py-3 text-body-sm font-medium text-muted-foreground";

export function CandidateProfileSidebar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Profile sections"
      className="w-full lg:sticky lg:top-6 lg:w-sidebar lg:shrink-0"
    >
      <ul
        className="flex flex-row flex-wrap gap-1 rounded-lg border border-border bg-card p-3 lg:flex-col"
        role="list"
      >
        {CANDIDATE_PROFILE_NAV_ITEMS.map(({ id, label, href }) => {
          if (!href) {
            return (
              <li key={id}>
                <span
                  aria-disabled="true"
                  className={cn(
                    NAV_ITEM_CLASSES,
                    "cursor-not-allowed opacity-60",
                  )}
                >
                  {label}
                </span>
              </li>
            );
          }

          const isActive = pathname.startsWith(href);

          return (
            <li key={id}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  NAV_ITEM_CLASSES,
                  "hover:bg-muted hover:text-foreground",
                  isActive &&
                    "bg-primary-subtle font-semibold text-primary hover:bg-primary-subtle hover:text-primary",
                )}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
