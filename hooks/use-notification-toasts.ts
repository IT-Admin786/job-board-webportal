"use client";

import { toast } from "sonner";

import { NOTIFICATION_TOAST_OPT_OUT_STORAGE_KEY } from "@/lib/constants";
import { useNotificationPreferences } from "@/hooks/use-notification-preferences";

/**
 * Whether a live notification pops up as a message in the focused tab. On
 * unless turned off; the choice is kept in this browser and mirrored in the
 * app store (null until useNotificationPreferencesSync has read it).
 */
export function useNotificationToasts() {
  const isEnabled =
    useNotificationPreferences({ key: "areToastsEnabled" }) ?? null;
  const setNotificationPreferences = useNotificationPreferences({
    key: "setNotificationPreferences",
  });

  const setEnabled = (enabled: boolean) => {
    if (enabled) {
      localStorage.removeItem(NOTIFICATION_TOAST_OPT_OUT_STORAGE_KEY);
    } else {
      localStorage.setItem(NOTIFICATION_TOAST_OPT_OUT_STORAGE_KEY, "true");
    }

    setNotificationPreferences({ areToastsEnabled: enabled });
    toast.success(
      enabled ? "Pop-up messages turned on" : "Pop-up messages turned off",
    );
  };

  return { isEnabled, setEnabled };
}
