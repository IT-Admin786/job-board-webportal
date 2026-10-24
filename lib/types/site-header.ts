import type { LucideIcon } from "lucide-react";

export enum NavNotificationIconEnum {
  APPLICATION = "application",
  VIEWED = "viewed",
  ALERT = "alert",
}

export interface NavNotification {
  id: string;
  icon: NavNotificationIconEnum;
  message: string;
  timeLabel: string;
  isUnread?: boolean;
}

export interface ProfileMenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
}
