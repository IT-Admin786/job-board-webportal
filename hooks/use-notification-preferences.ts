import { useContext } from "react";
import { useStore } from "zustand";

import { AppStoreContext } from "@/components/context/app-store-provider";

import { NotificationPreferencesState } from "@/lib/types/slice";

type UseNotificationPreferencesKeyProp<
  K extends keyof NotificationPreferencesState,
> = {
  key: K;
};

type UseNotificationPreferencesUndefinedProps = {
  key?: undefined;
};

type UseNotificationPreferencesProps = {
  key?: keyof NotificationPreferencesState;
};

export function useNotificationPreferences<
  K extends keyof NotificationPreferencesState,
>(
  options: UseNotificationPreferencesKeyProp<K>,
): NotificationPreferencesState[K];
export function useNotificationPreferences(
  options?: UseNotificationPreferencesUndefinedProps,
): NotificationPreferencesState;
export function useNotificationPreferences(
  options?: UseNotificationPreferencesProps,
) {
  const appStore = useContext(AppStoreContext);

  if (appStore === null) {
    throw new Error("AppStoreContext not found");
  }

  const { key } = options ?? {};

  const storeState = useStore(appStore, (state) => {
    if (key !== undefined) {
      return state.notificationPreferences[key];
    }
    return state.notificationPreferences;
  });

  return storeState;
}
