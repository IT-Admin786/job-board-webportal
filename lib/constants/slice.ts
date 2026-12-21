import { Config, NotificationPreferences } from "@/lib/schemas";

export const configInitialState = {
  TOTAL_WORKING_HOURS_IN_AMERICAN_YEAR: 1662,
  JOB_EXPIRING_SOON_DAYS: 7,
} satisfies Config;

export const notificationPreferencesInitialState = {
  desktopStatus: null,
  areToastsEnabled: null,
} satisfies NotificationPreferences;
