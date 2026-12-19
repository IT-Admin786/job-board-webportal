"use client";

import { useSyncExternalStore } from "react";
import { toast } from "sonner";

import { NOTIFICATION_TOAST_OPT_OUT_STORAGE_KEY } from "@/lib/constants";

const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

/** Re-reads the choice when it changes here or in another tab. */
function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getSnapshot(): boolean {
  return localStorage.getItem(NOTIFICATION_TOAST_OPT_OUT_STORAGE_KEY) === null;
}

/** Unknown while rendering on the server. */
function getServerSnapshot() {
  return null;
}

/**
 * Whether a live notification pops up as a message in the focused tab. On
 * unless turned off; the choice is kept in this browser.
 */
export function useNotificationToasts() {
  const isEnabled = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const setEnabled = (enabled: boolean) => {
    if (enabled) {
      localStorage.removeItem(NOTIFICATION_TOAST_OPT_OUT_STORAGE_KEY);
    } else {
      localStorage.setItem(NOTIFICATION_TOAST_OPT_OUT_STORAGE_KEY, "true");
    }

    emitChange();
    toast.success(
      enabled ? "Pop-up messages turned on" : "Pop-up messages turned off",
    );
  };

  return { isEnabled, setEnabled };
}
