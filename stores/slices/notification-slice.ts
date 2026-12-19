import { StateCreator } from "zustand";

import { NotificationPreferences } from "@/lib/schemas";
import { AppState } from "@/lib/types/slice";

export const createNotificationSlice: (
  initialState: NotificationPreferences,
) => StateCreator<
  AppState,
  [],
  [],
  Pick<AppState, "notificationPreferences">
> = (initialState) => {
  return (set) => ({
    notificationPreferences: {
      ...initialState,
      setNotificationPreferences: (preferences: NotificationPreferences) =>
        set((state) => ({
          notificationPreferences: {
            ...state.notificationPreferences,
            ...preferences,
          },
        })),
    },
  });
};
