import { create } from "zustand";

import { AppInitState, AppState } from "@/lib/types/slice";
import { createConfigSlice } from "./slices/config-slice";

export const createAppStore = (initialState: AppInitState) => {
  const configSliceCreator = createConfigSlice(initialState);

  return create<AppState>((...params) => ({
    ...initialState,
    ...configSliceCreator(...params),
  }));
};

export type AppStore = ReturnType<typeof createAppStore>;
