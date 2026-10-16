import type { LucideIcon } from "lucide-react";
import type { Route } from "next";

export interface HelpCategory {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface HelpSupportCard {
  icon: LucideIcon;
  title: string;
  description: string;
  ctaLabel: string;
  href: Route;
}
