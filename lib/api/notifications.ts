import {
  ApiNotification,
  ApiNotificationUnreadCount,
  notificationApiSchema,
  notificationListApiSchema,
  notificationUnreadCountApiSchema,
} from "@/lib/schemas";
import { NotificationsQueryParams, RequestMethod } from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { env } from "@/env";
import { api } from "./common/request";

/** The signed-in contact's or employer's notifications, newest first. */
export async function getNotifications(
  query?: NotificationsQueryParams,
): Promise<ApiPaginationResponse<ApiNotification[]>> {
  try {
    const response = await api({ path: "/notifications", query });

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

export async function getUnreadNotificationCount(): Promise<
  ApiResponse<ApiNotificationUnreadCount>
> {
  try {
    const response = await api({ path: "/notifications/unread-count" });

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

export async function markNotificationAsRead(
  notificationId: string,
): Promise<ApiResponse<ApiNotification>> {
  try {
    const response = await api({
      path: `/notifications/${notificationId}/read`,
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

export async function markAllNotificationsAsRead(): Promise<ApiResponse> {
  try {
    return await api({
      path: "/notifications/read-all",
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteNotification(
  notificationId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/notifications/${notificationId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

/** Deletes every notification of the signed-in contact or employer. */
export async function deleteAllNotifications(): Promise<ApiResponse> {
  try {
    return await api({
      path: "/notifications",
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

/** Deletes the signed-in contact's or employer's read notifications. */
export async function deleteReadNotifications(): Promise<ApiResponse> {
  try {
    return await api({
      path: "/notifications/read",
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

/** URL of the live notification stream (Server-Sent Events), opened with the auth cookies. */
export function getNotificationStreamUrl(): string {
  const { NEXT_PUBLIC_API_URL, NEXT_PUBLIC_API_VER } = env;

  return `${NEXT_PUBLIC_API_URL}/${NEXT_PUBLIC_API_VER}/notifications/stream`;
}
