"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { EMPLOYER_NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface EmployerNavLinksProps {
  onNavigate?: () => void;
}

export function EmployerNavLinks({ onNavigate }: EmployerNavLinksProps) {
  const pathname = usePathname();

  return (
    <ul className="flex flex-col gap-1" role="list">
      {EMPLOYER_NAV_ITEMS.map(({ label, href, icon: Icon }) => {
        const isActive = pathname.startsWith(href);

        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={isActive ? "page" : undefined}
              onClick={onNavigate}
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
  );
}
