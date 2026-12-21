/** The backend's NotificationEnum: what happened, stored on every inbox entry and push. */
export enum NotificationTypeEnum {
  JOB_APPLICATION_RECEIVED = "job_application_received",
  JOB_APPLICATION_CONFIRMATION = "job_application_confirmation",
  JOB_APPLICATION_STATUS_CHANGED = "job_application_status_changed",
  CONTACT_EMAIL_VERIFICATION = "contact_email_verification",
  LOGIN_OTP = "login_otp",
  CONTACT_PASSWORD_RESET = "contact_password_reset",
}

/** The read filter of GET /notifications; the backend defaults to all. */
export enum NotificationReadFilterEnum {
  ALL = "all",
  READ = "true",
  UNREAD = "false",
}

export type NotificationsQueryParams = BaseApiQueryParams & {
  read?: NotificationReadFilterEnum;
  type?: NotificationTypeEnum;
};

/** Ids the backend attaches to a notification so the frontend can open the related record. */
export type NotificationData = Record<string, string | number | boolean | null>;

/** Event names on the live notification stream (GET /notifications/stream). */
export enum NotificationStreamEventEnum {
  CREATED = "notification.created",
  UNREAD_COUNT = "notification.unread_count",
}

/** Whether this browser shows desktop alerts for notifications that arrive in a background tab. */
export enum DesktopNotificationStatusEnum {
  UNSUPPORTED = "unsupported",
  DISABLED = "disabled",
  DENIED = "denied",
  PROMPT = "prompt",
  ENABLED = "enabled",
}

/** Which open tab of the site has focus, as far as this tab knows. */
export enum FocusedTabEnum {
  THIS = "this",
  OTHER = "other",
  NONE = "none",
}

/** Messages the open tabs send each other so each knows which tab has focus. */
export enum TabFocusMessageEnum {
  FOCUSED = "focused",
  BLURRED = "blurred",
  WHO_IS_FOCUSED = "who-is-focused",
}

/** Which inbox the notifications come from; the backend keeps candidate and employer notifications apart. */
export enum NotificationAudienceEnum {
  CANDIDATE = "candidate",
  EMPLOYER = "employer",
}

/** A notification and the inbox it belongs to, so an action reaches that inbox's endpoints. */
export interface NotificationInboxRef {
  notificationId: string;
  audience: NotificationAudienceEnum;
}
