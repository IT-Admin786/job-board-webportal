import { create } from "zustand";

import { AppInitState, AppState } from "@/lib/types/slice";
import { createAuthSlice } from "./slices/auth-slice";
import { createConfigSlice } from "./slices/config-slice";
import { createNotificationSlice } from "./slices/notification-slice";

export const createAppStore = (initialState: AppInitState) => {
  const configSliceCreator = createConfigSlice(initialState.systemConfig);
  const authSliceCreator = createAuthSlice(initialState.auth);
  const notificationSliceCreator = createNotificationSlice(
    initialState.notificationPreferences,
  );

  return create<AppState>((...params) => ({
    ...configSliceCreator(...params),
    ...authSliceCreator(...params),
    ...notificationSliceCreator(...params),
  }));
};

export type AppStore = ReturnType<typeof createAppStore>;
