"use client";

import { EMPLOYER_ROLE } from "@/lib/constants";
import { NotificationAudienceEnum } from "@/lib/types";
import { useAuth } from "@/hooks/use-auth";
import { useIsEmployerDashboard } from "@/hooks/use-is-employer-dashboard";

/**
 * The inbox to use: the employer one inside the employer dashboard, and
 * elsewhere the one matching the account, as an employer sign-in can't read
 * the candidate inbox. Links follow it too.
 */
export function useNotificationAudience(): NotificationAudienceEnum {
  const isEmployerDashboard = useIsEmployerDashboard();
  const isEmployerAccount =
    useAuth({ key: "contact" })?.role.name === EMPLOYER_ROLE;

  return isEmployerDashboard || isEmployerAccount
    ? NotificationAudienceEnum.EMPLOYER
    : NotificationAudienceEnum.CANDIDATE;
}
