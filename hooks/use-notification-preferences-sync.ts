"use client";

import { useEffect } from "react";

import {
  DESKTOP_NOTIFICATION_OPT_OUT_STORAGE_KEY,
  DESKTOP_NOTIFICATION_PERMISSION_STATUSES,
  NOTIFICATION_TOAST_OPT_OUT_STORAGE_KEY,
} from "@/lib/constants";
import { DesktopNotificationStatusEnum } from "@/lib/types";
import { useNotificationPreferences } from "@/hooks/use-notification-preferences";

function readDesktopStatus(): DesktopNotificationStatusEnum {
  if (!("Notification" in window)) {
    return DesktopNotificationStatusEnum.UNSUPPORTED;
  }

  const status =
    DESKTOP_NOTIFICATION_PERMISSION_STATUSES[Notification.permission];
  const isOptedOut =
    localStorage.getItem(DESKTOP_NOTIFICATION_OPT_OUT_STORAGE_KEY) !== null;

  return status === DesktopNotificationStatusEnum.ENABLED && isOptedOut
    ? DesktopNotificationStatusEnum.DISABLED
    : status;
}

function readAreToastsEnabled(): boolean {
  return localStorage.getItem(NOTIFICATION_TOAST_OPT_OUT_STORAGE_KEY) === null;
}

/**
 * Copies this browser's notification choices into the app store after the
 * page loads, and again when the permission changes in the browser's
 * settings or a choice changes in another tab. Used once, in
 * NotificationProvider.
 */
export function useNotificationPreferencesSync() {
  const setNotificationPreferences = useNotificationPreferences({
    key: "setNotificationPreferences",
  });

  useEffect(() => {
    let permissionStatus: PermissionStatus | undefined;
    let isSubscribed = true;

    const sync = () =>
      setNotificationPreferences({
        desktopStatus: readDesktopStatus(),
        areToastsEnabled: readAreToastsEnabled(),
      });

    sync();
    window.addEventListener("storage", sync);

    if ("permissions" in navigator) {
      navigator.permissions
        .query({ name: "notifications" })
        .then((status) => {
          if (isSubscribed) {
            permissionStatus = status;
            status.addEventListener("change", sync);
          }
        })
        .catch(() => undefined);
    }

    return () => {
      isSubscribed = false;
      window.removeEventListener("storage", sync);
      permissionStatus?.removeEventListener("change", sync);
    };
  }, [setNotificationPreferences]);
}
