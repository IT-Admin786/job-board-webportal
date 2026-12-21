"use client";

import { useState } from "react";
import { toast } from "sonner";

import {
  DESKTOP_NOTIFICATION_OPT_OUT_STORAGE_KEY,
  DESKTOP_NOTIFICATION_PERMISSION_STATUSES,
} from "@/lib/constants";
import { DesktopNotificationStatusEnum } from "@/lib/types";
import { debugLog } from "@/lib/utils";
import { useNotificationPreferences } from "@/hooks/use-notification-preferences";

interface DesktopNotificationOptions {
  tag: string;
  title: string;
  body?: string | null;
  onClick: () => void;
}

/**
 * Desktop alerts (the browser's Notification API) for notifications that
 * arrive while the site is open in a background tab. Nothing reaches a
 * browser with no tab open. The status lives in the app store; it is null
 * until useNotificationPreferencesSync has read this browser.
 */
export function useDesktopNotifications() {
  const status = useNotificationPreferences({ key: "desktopStatus" }) ?? null;
  const setNotificationPreferences = useNotificationPreferences({
    key: "setNotificationPreferences",
  });
  const [isPending, setIsPending] = useState(false);

  /** Asks for permission; browsers only allow it from a click. */
  const enable = async () => {
    setIsPending(true);

    try {
      localStorage.removeItem(DESKTOP_NOTIFICATION_OPT_OUT_STORAGE_KEY);
      const permission = await Notification.requestPermission();
      setNotificationPreferences({
        desktopStatus: DESKTOP_NOTIFICATION_PERMISSION_STATUSES[permission],
      });

      if (permission === "granted") {
        toast.success("Desktop alerts turned on");
      }
    } catch (error) {
      debugLog.error(error);
      toast.error("Desktop alerts couldn't be turned on. Try again.");
    } finally {
      setIsPending(false);
    }
  };

  /** Browsers don't let a site revoke its own permission, so this remembers the choice instead. */
  const disable = () => {
    localStorage.setItem(DESKTOP_NOTIFICATION_OPT_OUT_STORAGE_KEY, "true");
    setNotificationPreferences({
      desktopStatus: DesktopNotificationStatusEnum.DISABLED,
    });
    toast.success("Desktop alerts turned off");
  };

  /** Shows an alert if they are on; tabs that show the same tag replace each other's alert. */
  const show = ({ tag, title, body, onClick }: DesktopNotificationOptions) => {
    if (status !== DesktopNotificationStatusEnum.ENABLED) {
      return;
    }

    try {
      const notification = new Notification(title, {
        tag,
        body: body ?? undefined,
        icon: "/favicon.ico",
      });

      notification.onclick = () => {
        window.focus();
        onClick();
        notification.close();
      };
    } catch (error) {
      // Android Chrome only allows notifications from a service worker.
      debugLog.error(error);
    }
  };

  return { status, isPending, enable, disable, show };
}
