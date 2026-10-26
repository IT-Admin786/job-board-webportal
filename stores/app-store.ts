import { create } from "zustand";

import { AppInitState, AppState } from "@/lib/types/slice";
import { createAuthSlice } from "./slices/auth-slice";
import { createConfigSlice } from "./slices/config-slice";

export const createAppStore = (initialState: AppInitState) => {
  const configSliceCreator = createConfigSlice(initialState.systemConfig);
  const authSliceCreator = createAuthSlice(initialState.auth);

  return create<AppState>((...params) => ({
    ...configSliceCreator(...params),
    ...authSliceCreator(...params),
  }));
};

export type AppStore = ReturnType<typeof createAppStore>;
