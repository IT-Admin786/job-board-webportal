"use client";

import { usePathname } from "next/navigation";

import { EMPLOYER_NAV_ITEMS } from "@/lib/constants";

/**
 * True on an employer dashboard page (any page in its sidebar), where links
 * go to the employer pages. Everywhere else, public pages included, links go
 * to the candidate pages.
 */
export function useIsEmployerDashboard(): boolean {
  const pathname = usePathname();

  return EMPLOYER_NAV_ITEMS.some(
    ({ href }) =>
      href !== undefined &&
      (pathname === href || pathname.startsWith(`${href}/`)),
  );
}
