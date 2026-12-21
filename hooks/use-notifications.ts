"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  deleteAllNotifications,
  deleteNotification,
  deleteReadNotifications,
  getNotificationCounts,
  getNotifications,
  getUnreadNotificationCount,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "@/lib/api";
import {
  DEFAULT_API_ERROR_MESSAGE,
  DEFAULT_PAGE_LIMIT,
  NOTIFICATIONS_COUNTS_QUERY_KEY,
  NOTIFICATIONS_LIST_QUERY_KEY,
  NOTIFICATIONS_QUERY_KEY,
  NOTIFICATIONS_UNREAD_COUNT_QUERY_KEY,
} from "@/lib/constants";
import { NotificationInboxRef, NotificationReadFilterEnum } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { useNotificationAudience } from "@/hooks/use-notification-audience";

interface UseNotificationsOptions {
  page?: number;
  limit?: number;
  read?: NotificationReadFilterEnum;
}

async function assertSuccess<TData>(
  request: Promise<ApiResponse<TData>>,
): Promise<ApiResponse<TData>> {
  const response = await request;

  if (!response.success) {
    const message = getApiMessage(response);
    throw new Error(message === "" ? DEFAULT_API_ERROR_MESSAGE : message);
  }

  return response;
}

/** One page of the signed-in account's notifications in the current inbox, newest first. */
export function useNotifications({
  page = 1,
  limit = DEFAULT_PAGE_LIMIT,
  read = NotificationReadFilterEnum.ALL,
}: UseNotificationsOptions = {}) {
  const contactId = useAuth({ key: "contact" })?.contactId;
  const audience = useNotificationAudience();
  const inboxKeyIndex = NOTIFICATIONS_LIST_QUERY_KEY.length;

  const { data: response, isPending } = useQuery({
    queryKey: [
      ...NOTIFICATIONS_LIST_QUERY_KEY,
      contactId,
      audience,
      read,
      page,
      limit,
    ],
    queryFn: () =>
      getNotifications(audience, {
        page: String(page),
        limit: String(limit),
        read,
      }),
    enabled: contactId != null,
    // Keep the last page while the next loads, never another account's or inbox's.
    placeholderData: (previousData, previousQuery) =>
      contactId != null &&
      previousQuery?.queryKey[inboxKeyIndex] === contactId &&
      previousQuery.queryKey[inboxKeyIndex + 1] === audience
        ? previousData
        : undefined,
  });

  return {
    notifications: response?.data ?? [],
    total: response?.total ?? 0,
    isLoading: isPending,
    isError: response?.success === false,
  };
}

/** The unread badge count; the notification stream keeps it current. */
export function useUnreadNotificationCount() {
  const contactId = useAuth({ key: "contact" })?.contactId;
  const audience = useNotificationAudience();

  const { data: response } = useQuery({
    queryKey: [...NOTIFICATIONS_UNREAD_COUNT_QUERY_KEY, contactId, audience],
    queryFn: () => getUnreadNotificationCount(audience),
    enabled: contactId != null,
  });

  return response?.data?.count ?? 0;
}

/** How many notifications the current inbox holds (all, read and unread), from GET /counts. */
export function useNotificationCounts() {
  const contactId = useAuth({ key: "contact" })?.contactId;
  const audience = useNotificationAudience();

  const { data: response, isPending } = useQuery({
    queryKey: [...NOTIFICATIONS_COUNTS_QUERY_KEY, contactId, audience],
    queryFn: () => getNotificationCounts(audience),
    enabled: contactId != null,
  });

  const total = response?.data?.total ?? 0;
  const unread = response?.data?.unread ?? 0;

  return {
    total,
    unread,
    read: total - unread,
    isLoading: isPending,
    isError: response?.success === false,
  };
}

/** Mark as read, mark all as read, delete, clear read and clear all, each refreshing every notification query. */
export function useNotificationActions() {
  const queryClient = useQueryClient();
  const audience = useNotificationAudience();

  const refresh = async () => {
    await queryClient.cancelQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
    await queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
  };

  const handleError = (error: Error) => toast.error(error.message);

  // Takes the notification's own inbox: a toast can be clicked after the
  // page (and so the current inbox) has changed.
  const markAsRead = useMutation({
    mutationFn: ({
      notificationId,
      audience: notificationAudience,
    }: NotificationInboxRef) =>
      assertSuccess(
        markNotificationAsRead(notificationAudience, notificationId),
      ),
    onSuccess: refresh,
    onError: handleError,
  });

  const markAllAsRead = useMutation({
    mutationFn: () => assertSuccess(markAllNotificationsAsRead(audience)),
    onSuccess: refresh,
    onError: handleError,
  });

  const remove = useMutation({
    mutationFn: (notificationId: string) =>
      assertSuccess(deleteNotification(audience, notificationId)),
    onSuccess: (response) => {
      toast.success(getApiMessage(response));
      return refresh();
    },
    onError: handleError,
  });

  const showMessageAndRefresh = (response: ApiResponse) => {
    toast.success(getApiMessage(response));
    return refresh();
  };

  const clearAll = useMutation({
    mutationFn: () => assertSuccess(deleteAllNotifications(audience)),
    onSuccess: showMessageAndRefresh,
    onError: handleError,
  });

  const clearRead = useMutation({
    mutationFn: () => assertSuccess(deleteReadNotifications(audience)),
    onSuccess: showMessageAndRefresh,
    onError: handleError,
  });

  return { markAsRead, markAllAsRead, remove, clearAll, clearRead };
}
