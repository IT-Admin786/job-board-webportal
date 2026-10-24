import { StateCreator } from "zustand";

import { Config } from "@/lib/schemas";
import { AppState } from "@/lib/types/slice";

export const createConfigSlice: (
  initialState: Config,
) => StateCreator<AppState, [], [], Pick<AppState, "systemConfig">> = (
  initialState,
) => {
  return (set) => ({
    systemConfig: {
      ...initialState,
      initializeConfig: (config: Config) =>
        set((state) => ({
          systemConfig: { ...state.systemConfig, ...config },
        })),
    },
  });
};
