"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";

import { getNotificationStreamUrl } from "@/lib/api";
import {
  NOTIFICATION_STREAM_RECONNECT_BASE_MS,
  NOTIFICATION_STREAM_RECONNECT_MAX_MS,
  NOTIFICATIONS_COUNTS_QUERY_KEY,
  NOTIFICATIONS_LIST_QUERY_KEY,
  NOTIFICATIONS_UNREAD_COUNT_QUERY_KEY,
} from "@/lib/constants";
import {
  notificationApiSchema,
  notificationUnreadCountEventSchema,
  type ApiNotification,
  type ApiNotificationUnreadCount,
} from "@/lib/schemas";
import { NotificationStreamEventEnum } from "@/lib/types";
import { debugLog } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { useNotificationAudience } from "@/hooks/use-notification-audience";

interface UseNotificationStreamOptions {
  onCreated: (notification: ApiNotification) => void;
}

function parseEventData(event: MessageEvent<string>): unknown {
  try {
    return JSON.parse(event.data);
  } catch {
    return undefined;
  }
}

/**
 * Listens to the current inbox's stream (GET /notifications/stream or
 * /employer/notifications/stream, Server-Sent Events) while someone is
 * signed in: keeps the unread badge current, refreshes the inbox lists when
 * the count changes, and hands each new notification to onCreated.
 */
export function useNotificationStream({
  onCreated,
}: UseNotificationStreamOptions) {
  const contactId = useAuth({ key: "contact" })?.contactId;
  const audience = useNotificationAudience();
  const queryClient = useQueryClient();
  const onCreatedRef = useRef(onCreated);

  useEffect(() => {
    onCreatedRef.current = onCreated;
  });

  useEffect(() => {
    if (contactId == null) {
      return;
    }

    const unreadCountQueryKey = [
      ...NOTIFICATIONS_UNREAD_COUNT_QUERY_KEY,
      contactId,
      audience,
    ];
    let source: EventSource | undefined;
    let reconnectTimer: ReturnType<typeof setTimeout> | undefined;
    let failedAttempts = 0;
    let latestVersion = -1;

    // invalidateQueries reuses a first request still in flight, which was
    // read before this change; cancel it so the refetch reads fresh data.
    const refresh = async (queryKey: string[]) => {
      await queryClient.cancelQueries({ queryKey });
      await queryClient.invalidateQueries({ queryKey });
    };
    const refreshListsAndCounts = () =>
      Promise.all([
        refresh(NOTIFICATIONS_LIST_QUERY_KEY),
        refresh(NOTIFICATIONS_COUNTS_QUERY_KEY),
      ]);

    const handleUnreadCount = (event: MessageEvent<string>) => {
      const result = notificationUnreadCountEventSchema.safeParse(
        parseEventData(event),
      );

      if (!result.success) {
        debugLog.warn("Invalid unread count event", event.data);
        return;
      }

      const { count, version } = result.data;

      // Two changes at once can publish their counts out of order.
      if (version < latestVersion) {
        return;
      }

      latestVersion = version;

      // A GET /notifications/unread-count still in flight was read earlier;
      // cancelling it now (it rolls back at once) stops it overwriting this.
      void queryClient.cancelQueries({
        queryKey: unreadCountQueryKey,
        exact: true,
      });

      const previous =
        queryClient.getQueryData<ApiResponse<ApiNotificationUnreadCount>>(
          unreadCountQueryKey,
        );

      queryClient.setQueryData<ApiResponse<ApiNotificationUnreadCount>>(
        unreadCountQueryKey,
        { success: true, message: "", data: { count } },
      );

      // Covers notifications created, read or deleted in another tab, and
      // anything missed while the stream was closed.
      if (previous?.data?.count !== count) {
        void refreshListsAndCounts();
      }
    };

    const handleCreated = (event: MessageEvent<string>) => {
      const result = notificationApiSchema.safeParse(parseEventData(event));

      if (!result.success) {
        debugLog.warn("Invalid notification event", event.data);
        return;
      }

      onCreatedRef.current(result.data);
    };

    const connect = () => {
      const stream = new EventSource(getNotificationStreamUrl(audience), {
        withCredentials: true,
      });
      source = stream;

      stream.addEventListener("open", () => {
        failedAttempts = 0;
      });
      stream.addEventListener(
        NotificationStreamEventEnum.UNREAD_COUNT,
        handleUnreadCount,
      );
      stream.addEventListener(
        NotificationStreamEventEnum.CREATED,
        handleCreated,
      );
      stream.addEventListener("error", () => {
        // CONNECTING means the browser is already reconnecting on its own.
        if (stream.readyState !== EventSource.CLOSED) {
          return;
        }

        const delay = Math.min(
          NOTIFICATION_STREAM_RECONNECT_BASE_MS * 2 ** failedAttempts,
          NOTIFICATION_STREAM_RECONNECT_MAX_MS,
        );
        failedAttempts += 1;
        reconnectTimer = setTimeout(connect, delay);
      });
    };

    connect();

    return () => {
      clearTimeout(reconnectTimer);
      source?.close();
    };
  }, [audience, contactId, queryClient]);
}
