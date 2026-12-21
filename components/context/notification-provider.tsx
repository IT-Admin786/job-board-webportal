"use client";

import { ReactNode } from "react";

import { useLiveNotifications } from "@/hooks/use-live-notifications";
import { useNotificationPreferencesSync } from "@/hooks/use-notification-preferences-sync";

interface NotificationProviderProps {
  children: ReactNode;
}

/** Reads this browser's notification choices into the app store and listens for live notifications. */
export function NotificationProvider({ children }: NotificationProviderProps) {
  useNotificationPreferencesSync();
  useLiveNotifications();

  return children;
}
