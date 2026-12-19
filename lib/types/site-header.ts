import type { LucideIcon } from "lucide-react";
import type { Route } from "next";

export interface ProfileMenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
  href?: Route;
}
