"use client";

import { useState, useSyncExternalStore } from "react";
import { toast } from "sonner";

import { DESKTOP_NOTIFICATION_OPT_OUT_STORAGE_KEY } from "@/lib/constants";
import { DesktopNotificationStatusEnum } from "@/lib/types";
import { debugLog } from "@/lib/utils";

interface DesktopNotificationOptions {
  tag: string;
  title: string;
  body?: string | null;
  onClick: () => void;
}

const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

/** Re-reads the status when the permission changes in the browser's settings or opt-out changes in another tab. */
function subscribe(listener: () => void) {
  let permissionStatus: PermissionStatus | undefined;
  let isSubscribed = true;

  listeners.add(listener);
  window.addEventListener("storage", listener);

  if ("permissions" in navigator) {
    navigator.permissions
      .query({ name: "notifications" })
      .then((status) => {
        if (isSubscribed) {
          permissionStatus = status;
          status.addEventListener("change", listener);
        }
      })
      .catch(() => undefined);
  }

  return () => {
    isSubscribed = false;
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
    permissionStatus?.removeEventListener("change", listener);
  };
}

function getSnapshot(): DesktopNotificationStatusEnum {
  if (!("Notification" in window)) {
    return DesktopNotificationStatusEnum.UNSUPPORTED;
  }

  if (Notification.permission === "denied") {
    return DesktopNotificationStatusEnum.DENIED;
  }

  if (Notification.permission === "default") {
    return DesktopNotificationStatusEnum.PROMPT;
  }

  return localStorage.getItem(DESKTOP_NOTIFICATION_OPT_OUT_STORAGE_KEY) === null
    ? DesktopNotificationStatusEnum.ENABLED
    : DesktopNotificationStatusEnum.DISABLED;
}

/** Unknown while rendering on the server. */
function getServerSnapshot() {
  return null;
}

/**
 * Desktop alerts (the browser's Notification API) for notifications that
 * arrive while the site is open in a background tab. Nothing reaches a
 * browser with no tab open.
 */
export function useDesktopNotifications() {
  const status = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const [isPending, setIsPending] = useState(false);

  /** Asks for permission; browsers only allow it from a click. */
  const enable = async () => {
    setIsPending(true);

    try {
      localStorage.removeItem(DESKTOP_NOTIFICATION_OPT_OUT_STORAGE_KEY);
      const permission = await Notification.requestPermission();
      emitChange();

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
    emitChange();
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
