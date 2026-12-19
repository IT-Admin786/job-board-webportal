import { Bell } from "lucide-react";

import { DashboardScopeEnum, type SettingsTab } from "@/lib/types";
import { PATHS } from "./common";

export const SETTINGS_TABS: Record<DashboardScopeEnum, SettingsTab[]> = {
  [DashboardScopeEnum.CANDIDATE]: [
    {
      label: "Notifications",
      href: PATHS.CANDIDATE.NOTIFICATION_SETTINGS,
      icon: Bell,
    },
  ],
  [DashboardScopeEnum.EMPLOYER]: [
    {
      label: "Notifications",
      href: PATHS.EMPLOYER.NOTIFICATION_SETTINGS,
      icon: Bell,
    },
  ],
};
