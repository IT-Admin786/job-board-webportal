"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  deleteAllNotifications,
  deleteNotification,
  deleteReadNotifications,
  getNotifications,
  getUnreadNotificationCount,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "@/lib/api";
import {
  DEFAULT_API_ERROR_MESSAGE,
  DEFAULT_PAGE_LIMIT,
  NOTIFICATIONS_LIST_QUERY_KEY,
  NOTIFICATIONS_QUERY_KEY,
  NOTIFICATIONS_UNREAD_COUNT_QUERY_KEY,
} from "@/lib/constants";
import { NotificationReadFilterEnum } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";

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

/** One page of the signed-in account's notifications, newest first. */
export function useNotifications({
  page = 1,
  limit = DEFAULT_PAGE_LIMIT,
  read = NotificationReadFilterEnum.ALL,
}: UseNotificationsOptions = {}) {
  const contactId = useAuth({ key: "contact" })?.contactId;

  const { data: response, isPending } = useQuery({
    queryKey: [...NOTIFICATIONS_LIST_QUERY_KEY, contactId, read, page, limit],
    queryFn: () =>
      getNotifications({
        page: String(page),
        limit: String(limit),
        read,
      }),
    enabled: contactId != null,
    // Keep the last page while the next loads, never another account's.
    placeholderData: (previousData, previousQuery) =>
      contactId != null &&
      previousQuery?.queryKey[NOTIFICATIONS_LIST_QUERY_KEY.length] === contactId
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

  const { data: response } = useQuery({
    queryKey: [...NOTIFICATIONS_UNREAD_COUNT_QUERY_KEY, contactId],
    queryFn: () => getUnreadNotificationCount(),
    enabled: contactId != null,
  });

  return response?.data?.count ?? 0;
}

/** Mark as read, mark all as read, delete, clear read and clear all, each refreshing every notification query. */
export function useNotificationActions() {
  const queryClient = useQueryClient();

  const refresh = async () => {
    await queryClient.cancelQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
    await queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
  };

  const handleError = (error: Error) => toast.error(error.message);

  const markAsRead = useMutation({
    mutationFn: (notificationId: string) =>
      assertSuccess(markNotificationAsRead(notificationId)),
    onSuccess: refresh,
    onError: handleError,
  });

  const markAllAsRead = useMutation({
    mutationFn: () => assertSuccess(markAllNotificationsAsRead()),
    onSuccess: refresh,
    onError: handleError,
  });

  const remove = useMutation({
    mutationFn: (notificationId: string) =>
      assertSuccess(deleteNotification(notificationId)),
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
    mutationFn: () => assertSuccess(deleteAllNotifications()),
    onSuccess: showMessageAndRefresh,
    onError: handleError,
  });

  const clearRead = useMutation({
    mutationFn: () => assertSuccess(deleteReadNotifications()),
    onSuccess: showMessageAndRefresh,
    onError: handleError,
  });

  return { markAsRead, markAllAsRead, remove, clearAll, clearRead };
}
