import { formatDistanceToNow } from "date-fns";
import type { Route } from "next";

import { PATHS } from "@/lib/constants";
import type { ApiNotification } from "@/lib/schemas";
import { NotificationTypeEnum, type NotificationData } from "@/lib/types";
import { getCandidateApplicationDetailLink } from "./candidate-application";
import { getEmployerApplicationDetailLink } from "./employer";

interface NotificationLinkOptions {
  type: string;
  data?: NotificationData | null;
  isEmployer: boolean;
}

export function getNotificationsPageLink(isEmployer: boolean): Route {
  return isEmployer
    ? PATHS.EMPLOYER.NOTIFICATIONS
    : PATHS.CANDIDATE.NOTIFICATIONS;
}

export function getNotificationSettingsLink(isEmployer: boolean): Route {
  return isEmployer
    ? PATHS.EMPLOYER.NOTIFICATION_SETTINGS
    : PATHS.CANDIDATE.NOTIFICATION_SETTINGS;
}

/** The page a notification opens. */
export function getNotificationLink({
  type,
  data,
  isEmployer,
}: NotificationLinkOptions): Route {
  const jobApplicationId = data?.jobApplicationId;

  if (typeof jobApplicationId === "string") {
    if (type === NotificationTypeEnum.JOB_APPLICATION_RECEIVED) {
      return getEmployerApplicationDetailLink(jobApplicationId);
    }

    if (
      type === NotificationTypeEnum.JOB_APPLICATION_STATUS_CHANGED ||
      type === NotificationTypeEnum.JOB_APPLICATION_CONFIRMATION
    ) {
      return getCandidateApplicationDetailLink(jobApplicationId);
    }
  }

  return getNotificationsPageLink(isEmployer);
}

export function isNotificationUnread({ readAt }: ApiNotification): boolean {
  return readAt === null || readAt === undefined;
}

/** When a notification arrived, e.g. "5 minutes ago". */
export function formatNotificationTime(createdAt: Date): string {
  return formatDistanceToNow(createdAt, { addSuffix: true });
}
