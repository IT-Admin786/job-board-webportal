import { z } from "zod";

import {
  dateStringSchema,
  numberSchema,
  stringSchema,
  uuidSchema,
} from "@/lib/schemas/common";
import { NotificationTypeEnum, TabFocusMessageEnum } from "@/lib/types";

const notificationDataSchema = z.record(
  z.string(),
  z.union([z.string(), z.number(), z.boolean(), z.null()]),
);

/** A row of GET /notifications. */
export const notificationApiSchema = z.object({
  notificationId: uuidSchema({ name: "Notification ID" }),
  type: z.enum(NotificationTypeEnum),
  title: stringSchema({ name: "Title" }),
  body: stringSchema({ name: "Body" }).nullish(),
  data: notificationDataSchema.nullish(),
  readAt: dateStringSchema({ name: "Read At" }).nullish(),
  createdAt: dateStringSchema({ name: "Created At" }),
});

export type ApiNotification = z.infer<typeof notificationApiSchema>;

export const notificationListApiSchema = z.array(notificationApiSchema);

/** Response shape for GET /notifications/unread-count. */
export const notificationUnreadCountApiSchema = z.object({
  count: numberSchema({ name: "Unread Count" }),
});

export type ApiNotificationUnreadCount = z.infer<
  typeof notificationUnreadCountApiSchema
>;

/** Data of GET /notifications/counts: every notification and the unread ones. */
export const notificationCountsApiSchema = z.object({
  total: numberSchema({ name: "Total Count" }),
  unread: numberSchema({ name: "Unread Count" }),
});

export type ApiNotificationCounts = z.infer<typeof notificationCountsApiSchema>;

/**
 * Data of the stream's notification.unread_count event. version is the
 * database time the count was read at; counts can arrive out of order, so
 * only the highest version counts.
 */
export const notificationUnreadCountEventSchema =
  notificationUnreadCountApiSchema.extend({
    version: numberSchema({ name: "Unread Count Version" }),
  });

/** What the open tabs send each other on the tabs BroadcastChannel. */
export const tabFocusMessageSchema = z.object({
  type: z.enum(TabFocusMessageEnum),
  tabId: z.string(),
});

export type TabFocusMessage = z.infer<typeof tabFocusMessageSchema>;
