import { StateCreator } from "zustand";

import { Config } from "@/lib/schemas";
import { ConfigState } from "@/lib/types/slice";

export const createConfigSlice: (
  initialState: Config,
) => StateCreator<ConfigState> = (initialState) => {
  return (set) => ({
    ...initialState,
    initializeConfig: (config: Config) => set(config),
  });
};
