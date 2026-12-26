import { Bookmark, Briefcase, FileText, Settings, User } from "lucide-react";

import { PATHS } from "@/lib/constants/common";
import type { ProfileMenuItem } from "@/lib/types/site-header";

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
  {
    id: "documents",
    label: "Resume & Documents",
    icon: FileText,
    href: PATHS.CANDIDATE.RESUME_AND_DOCUMENTS,
  },
  {
    id: "settings",
    label: "Account Settings",
    icon: Settings,
    href: PATHS.CANDIDATE.SETTINGS,
  },
];

export const EMPLOYER_PROFILE_MENU_ITEMS: ProfileMenuItem[] = [
  {
    id: "profile",
    label: "My Profile",
    icon: User,
    href: PATHS.EMPLOYER.PROFILE_OVERVIEW,
  },
  {
    id: "applications",
    label: "Applications",
    icon: Briefcase,
    href: PATHS.EMPLOYER.APPLICATIONS,
  },
  {
    id: "settings",
    label: "Account Settings",
    icon: Settings,
    href: PATHS.EMPLOYER.SETTINGS,
  },
];

export const MAX_VISIBLE_UNREAD_COUNT = 9;
