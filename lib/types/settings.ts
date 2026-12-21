import type { LucideIcon } from "lucide-react";
import type { Route } from "next";

/** One tab of the Settings page; each tab is its own route. */
export interface SettingsTab {
  label: string;
  href: Route;
  icon: LucideIcon;
}
