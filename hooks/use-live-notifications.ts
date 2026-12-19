"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { toast } from "sonner";

import {
  DESKTOP_NOTIFICATION_DELAY_MS,
  NOTIFICATION_TABS_CHANNEL_NAME,
} from "@/lib/constants";
import type { ApiNotification } from "@/lib/schemas";
import { getNotificationLink } from "@/lib/utils";
import { useDesktopNotifications } from "@/hooks/use-desktop-notifications";
import { useIsEmployerDashboard } from "@/hooks/use-is-employer-dashboard";
import { useNotificationStream } from "@/hooks/use-notification-stream";
import { useNotificationToasts } from "@/hooks/use-notification-toasts";
import { useNotificationActions } from "@/hooks/use-notifications";

function isTabFocused(): boolean {
  return document.visibilityState === "visible" && document.hasFocus();
}

/**
 * Shows each live notification once: as a toast in the focused tab, or as a
 * desktop alert when no tab of the site has focus. Either can be turned off
 * on the notification settings page. Every open tab gets the
 * event, so a focused tab tells the others it has shown it.
 */
export function useLiveNotifications() {
  const router = useRouter();
  const isEmployerDashboard = useIsEmployerDashboard();
  const { markAsRead } = useNotificationActions();
  const desktop = useDesktopNotifications();
  const { isEnabled: areToastsEnabled } = useNotificationToasts();
  const channelRef = useRef<BroadcastChannel>(undefined);
  const shownElsewhereRef = useRef(new Set<string>());

  useEffect(() => {
    if (!("BroadcastChannel" in window)) {
      return;
    }

    const channel = new BroadcastChannel(NOTIFICATION_TABS_CHANNEL_NAME);
    const shownElsewhere = shownElsewhereRef.current;

    channel.onmessage = ({ data }: MessageEvent<unknown>) => {
      if (typeof data === "string") {
        shownElsewhere.add(data);
      }
    };
    channelRef.current = channel;

    return () => {
      channel.close();
      channelRef.current = undefined;
    };
  }, []);

  useNotificationStream({
    onCreated: (notification: ApiNotification) => {
      const { notificationId, title, body } = notification;
      const open = () => {
        markAsRead.mutate(notificationId);
        router.push(
          getNotificationLink({
            ...notification,
            isEmployer: isEmployerDashboard,
          }),
        );
      };

      if (isTabFocused()) {
        // Claimed even with pop-ups off, so other tabs don't alert either.
        channelRef.current?.postMessage(notificationId);

        if (areToastsEnabled === false) {
          return;
        }

        toast(title, {
          description: body ?? undefined,
          action: { label: "View", onClick: open },
        });
        return;
      }

      setTimeout(() => {
        if (shownElsewhereRef.current.delete(notificationId)) {
          return;
        }

        desktop.show({ tag: notificationId, title, body, onClick: open });
      }, DESKTOP_NOTIFICATION_DELAY_MS);
    },
  });
}
