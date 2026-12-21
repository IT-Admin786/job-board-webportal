"use client";

import { usePathname } from "next/navigation";

import { EMPLOYER_ROUTE_PREFIX } from "@/lib/constants";
import { NotificationAudienceEnum } from "@/lib/types";

/**
 * The inbox to use, from the page's path: the employer one on employer pages
 * (under /employers, which require the employer sign-in), the candidate one
 * everywhere else. Links follow it too.
 */
export function useNotificationAudience(): NotificationAudienceEnum {
  const pathname = usePathname();
  const isEmployerPage =
    pathname === EMPLOYER_ROUTE_PREFIX ||
    pathname.startsWith(`${EMPLOYER_ROUTE_PREFIX}/`);

  return isEmployerPage
    ? NotificationAudienceEnum.EMPLOYER
    : NotificationAudienceEnum.CANDIDATE;
}
