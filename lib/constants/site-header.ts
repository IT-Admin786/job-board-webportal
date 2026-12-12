import {
  Bell,
  Bookmark,
  Briefcase,
  Eye,
  FileText,
  User,
  type LucideIcon,
} from "lucide-react";

import { PATHS } from "@/lib/constants/common";
import {
  NavNotificationIconEnum,
  type ProfileMenuItem,
} from "@/lib/types/site-header";

export const PROFILE_MENU_ITEMS: ProfileMenuItem[] = [
  {
    id: "profile",
    label: "My Profile",
    icon: User,
    href: PATHS.CANDIDATE.PROFILE_OVERVIEW,
  },
  {
    id: "applications",
    label: "My Applications",
    icon: Briefcase,
    href: PATHS.CANDIDATE.APPLICATIONS,
  },
  { id: "saved-jobs", label: "Saved Jobs", icon: Bookmark },
  { id: "job-alerts", label: "Job Alerts", icon: Bell },
  {
    id: "documents",
    label: "Resume & Documents",
    icon: FileText,
    href: PATHS.CANDIDATE.RESUME_AND_DOCUMENTS,
  },
  // { id: "settings", label: "Account Settings", icon: Settings },
];

export const NAV_NOTIFICATION_ICONS: Record<
  NavNotificationIconEnum,
  LucideIcon
> = {
  [NavNotificationIconEnum.APPLICATION]: Briefcase,
  [NavNotificationIconEnum.VIEWED]: Eye,
  [NavNotificationIconEnum.ALERT]: Bell,
};

export const MAX_VISIBLE_UNREAD_COUNT = 9;
