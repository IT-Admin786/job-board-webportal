import { NOTIFICATION_API_PATHS } from "@/lib/constants";
import {
  ApiNotification,
  ApiNotificationCounts,
  ApiNotificationUnreadCount,
  notificationApiSchema,
  notificationCountsApiSchema,
  notificationListApiSchema,
  notificationUnreadCountApiSchema,
} from "@/lib/schemas";
import {
  NotificationAudienceEnum,
  NotificationsQueryParams,
  RequestMethod,
} from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { env } from "@/env";
import { api } from "./common/request";

/** The signed-in account's notifications in the given inbox, newest first. */
export async function getNotifications(
  audience: NotificationAudienceEnum,
  query?: NotificationsQueryParams,
): Promise<ApiPaginationResponse<ApiNotification[]>> {
  try {
    const response = await api({
      path: NOTIFICATION_API_PATHS[audience],
      query,
    });

    return {
      ...response,
      data:
        response?.data != null
          ? notificationListApiSchema.parse(response.data)
          : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getUnreadNotificationCount(
  audience: NotificationAudienceEnum,
): Promise<ApiResponse<ApiNotificationUnreadCount>> {
  try {
    const response = await api({
      path: `${NOTIFICATION_API_PATHS[audience]}/unread-count`,
    });

    return {
      ...response,
      data:
        response?.data != null
          ? notificationUnreadCountApiSchema.parse(response.data)
          : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** How many notifications the given inbox holds, all and unread. */
export async function getNotificationCounts(
  audience: NotificationAudienceEnum,
): Promise<ApiResponse<ApiNotificationCounts>> {
  try {
    const response = await api({
      path: `${NOTIFICATION_API_PATHS[audience]}/counts`,
    });

    return {
      ...response,
      data:
        response?.data != null
          ? notificationCountsApiSchema.parse(response.data)
          : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function markNotificationAsRead(
  audience: NotificationAudienceEnum,
  notificationId: string,
): Promise<ApiResponse<ApiNotification>> {
  try {
    const response = await api({
      path: `${NOTIFICATION_API_PATHS[audience]}/${notificationId}/read`,
      method: RequestMethod.PATCH,
    });

    return {
      ...response,
      data:
        response?.data != null
          ? notificationApiSchema.parse(response.data)
          : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function markAllNotificationsAsRead(
  audience: NotificationAudienceEnum,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `${NOTIFICATION_API_PATHS[audience]}/read-all`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteNotification(
  audience: NotificationAudienceEnum,
  notificationId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `${NOTIFICATION_API_PATHS[audience]}/${notificationId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

/** Deletes every notification in the given inbox. */
export async function deleteAllNotifications(
  audience: NotificationAudienceEnum,
): Promise<ApiResponse> {
  try {
    return await api({
      path: NOTIFICATION_API_PATHS[audience],
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

/** Deletes the read notifications in the given inbox. */
export async function deleteReadNotifications(
  audience: NotificationAudienceEnum,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `${NOTIFICATION_API_PATHS[audience]}/read`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

/** URL of the live notification stream (Server-Sent Events), opened with the auth cookies. */
export function getNotificationStreamUrl(
  audience: NotificationAudienceEnum,
): string {
  const { NEXT_PUBLIC_API_URL, NEXT_PUBLIC_API_VER } = env;

  return `${NEXT_PUBLIC_API_URL}/${NEXT_PUBLIC_API_VER}${NOTIFICATION_API_PATHS[audience]}/stream`;
}
