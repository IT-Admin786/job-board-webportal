import { z } from "zod";

import { DesktopNotificationStatusEnum } from "@/lib/types";

/** This browser's notification choices; unknown (null) until it has been read on the client. */
export const notificationPreferencesSchema = z.object({
  desktopStatus: z.enum(DesktopNotificationStatusEnum).nullish(),
  areToastsEnabled: z.boolean().nullish(),
});

export type NotificationPreferences = z.infer<
  typeof notificationPreferencesSchema
>;
