"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import type { ApiNotification } from "@/lib/schemas";
import { FocusedTabEnum, NotificationAudienceEnum } from "@/lib/types";
import { getNotificationLink } from "@/lib/utils";
import { useDesktopNotifications } from "@/hooks/use-desktop-notifications";
import { useFocusedTab } from "@/hooks/use-focused-tab";
import { useNotificationAudience } from "@/hooks/use-notification-audience";
import { useNotificationStream } from "@/hooks/use-notification-stream";
import { useNotificationToasts } from "@/hooks/use-notification-toasts";
import { useNotificationActions } from "@/hooks/use-notifications";

/**
 * Shows each live notification once: as a toast in the focused tab, or as a
 * desktop alert when no tab of the site has focus. Either can be turned off
 * on the notification settings page. Every open tab gets the event; tabs
 * already know which one is focused, so only that one acts on it.
 */
export function useLiveNotifications() {
  const router = useRouter();
  const audience = useNotificationAudience();
  const { markAsRead } = useNotificationActions();
  const desktop = useDesktopNotifications();
  const { isEnabled: areToastsEnabled } = useNotificationToasts();
  const getFocusedTab = useFocusedTab();

  useNotificationStream({
    onCreated: (notification: ApiNotification) => {
      const { notificationId, title, body } = notification;
      const open = () => {
        markAsRead.mutate({ notificationId, audience });
        router.push(
          getNotificationLink({
            ...notification,
            isEmployer: audience === NotificationAudienceEnum.EMPLOYER,
          }),
        );
      };
      const focusedTab = getFocusedTab();

      if (focusedTab === FocusedTabEnum.THIS) {
        if (areToastsEnabled === false) {
          return;
        }

        toast(title, {
          description: body ?? undefined,
          action: { label: "View", onClick: open },
        });
        return;
      }

      // Every background tab shows it with the same tag, so the browser
      // keeps a single alert.
      if (focusedTab === FocusedTabEnum.NONE) {
        desktop.show({ tag: notificationId, title, body, onClick: open });
      }
    },
  });
}
