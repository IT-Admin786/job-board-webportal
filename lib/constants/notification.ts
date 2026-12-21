import { Bell, Briefcase, FileCheck, type LucideIcon } from "lucide-react";

import {
  DesktopNotificationStatusEnum,
  NotificationAudienceEnum,
  NotificationReadFilterEnum,
  NotificationTypeEnum,
} from "@/lib/types";

export const NOTIFICATIONS_QUERY_KEY = ["notifications"];

/** Where each inbox's endpoints live: /notifications takes a candidate sign-in, /employer/notifications an employer one. */
export const NOTIFICATION_API_PATHS: Record<NotificationAudienceEnum, string> =
  {
    [NotificationAudienceEnum.CANDIDATE]: "/notifications",
    [NotificationAudienceEnum.EMPLOYER]: "/employer/notifications",
  };

export const NOTIFICATIONS_LIST_QUERY_KEY = [
  ...NOTIFICATIONS_QUERY_KEY,
  "list",
];

export const NOTIFICATIONS_UNREAD_COUNT_QUERY_KEY = [
  ...NOTIFICATIONS_QUERY_KEY,
  "unread-count",
];

export const NOTIFICATIONS_COUNTS_QUERY_KEY = [
  ...NOTIFICATIONS_QUERY_KEY,
  "counts",
];

/** How many of the newest notifications the header dropdown shows. */
export const NOTIFICATIONS_MENU_LIMIT = 5;

/**
 * Wait before reopening a stream the browser gave up on (e.g. the API was
 * down or answered 401), doubling up to the max. A stream the server ends
 * normally is reopened by the browser itself, after the retry the server sets.
 */
export const NOTIFICATION_STREAM_RECONNECT_BASE_MS = 5 * 1000;
export const NOTIFICATION_STREAM_RECONNECT_MAX_MS = 5 * 60 * 1000;

export const NOTIFICATION_TYPE_ICONS: Record<NotificationTypeEnum, LucideIcon> =
  {
    [NotificationTypeEnum.JOB_APPLICATION_RECEIVED]: Briefcase,
    [NotificationTypeEnum.JOB_APPLICATION_CONFIRMATION]: FileCheck,
    [NotificationTypeEnum.JOB_APPLICATION_STATUS_CHANGED]: Briefcase,
    [NotificationTypeEnum.CONTACT_EMAIL_VERIFICATION]: Bell,
    [NotificationTypeEnum.LOGIN_OTP]: Bell,
    [NotificationTypeEnum.CONTACT_PASSWORD_RESET]: Bell,
  };

export const NOTIFICATION_READ_FILTER_TABS: {
  value: NotificationReadFilterEnum;
  label: string;
}[] = [
  { value: NotificationReadFilterEnum.ALL, label: "All" },
  { value: NotificationReadFilterEnum.UNREAD, label: "Unread" },
];

/** Set when the user turns desktop alerts off, so they stay off on this browser. */
export const DESKTOP_NOTIFICATION_OPT_OUT_STORAGE_KEY =
  "desktop-notification-opt-out";

/** What the browser's notification permission means for desktop alerts (before the user's own on/off choice). */
export const DESKTOP_NOTIFICATION_PERMISSION_STATUSES: Record<
  NotificationPermission,
  DesktopNotificationStatusEnum
> = {
  granted: DesktopNotificationStatusEnum.ENABLED,
  denied: DesktopNotificationStatusEnum.DENIED,
  default: DesktopNotificationStatusEnum.PROMPT,
};

/** Set when the user turns pop-up messages off, so they stay off on this browser. */
export const NOTIFICATION_TOAST_OPT_OUT_STORAGE_KEY =
  "notification-toast-opt-out";

export const DESKTOP_NOTIFICATION_STATUS_DESCRIPTIONS: Record<
  DesktopNotificationStatusEnum,
  string
> = {
  [DesktopNotificationStatusEnum.ENABLED]:
    "On. You'll get a desktop alert when something new arrives while Rolenaro is open in another tab.",
  [DesktopNotificationStatusEnum.DISABLED]:
    "Off for this browser. You'll still see notifications here and by email.",
  [DesktopNotificationStatusEnum.PROMPT]:
    "Get a desktop alert when something new arrives while Rolenaro is open in another tab.",
  [DesktopNotificationStatusEnum.DENIED]:
    "Blocked by your browser. Allow notifications for this site in your browser settings, then reload the page.",
  [DesktopNotificationStatusEnum.UNSUPPORTED]: "Not available on this browser.",
};

/** When the user last dismissed the "turn on desktop alerts" banner. */
export const DESKTOP_NOTIFICATION_BANNER_DISMISSED_AT_STORAGE_KEY =
  "desktop-notification-banner-dismissed-at";

/** How long "Not now" hides the banner before asking again. */
export const DESKTOP_NOTIFICATION_BANNER_SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;

/** BroadcastChannel the open tabs use to tell each other which tab has focus. */
export const NOTIFICATION_TABS_CHANNEL_NAME = "notifications";
