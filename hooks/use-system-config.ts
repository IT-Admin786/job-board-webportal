import { useContext } from "react";
import { useStore } from "zustand";

import { AppStoreContext } from "@/components/context/app-store-provider";

import { ConfigState } from "@/lib/types/slice";

type UseSystemConfigKeyProp<K extends keyof ConfigState> = {
  key: K;
};

type UseSystemConfigUndefinedProps = {
  key?: undefined;
};

type UseSystemConfigProps = {
  key?: keyof ConfigState;
};

export function useSystemConfig<K extends keyof ConfigState>(
  options: UseSystemConfigKeyProp<K>,
): ConfigState[K];
export function useSystemConfig(
  options?: UseSystemConfigUndefinedProps,
): ConfigState;
export function useSystemConfig(options?: UseSystemConfigProps) {
  const appStore = useContext(AppStoreContext);

  if (!appStore) throw new Error("AppStoreContext not found");

  const { key } = options ?? {};

  const storeState = useStore(appStore, (state) => {
    if (key) {
      return state.systemConfig[key];
    }
    return state.systemConfig;
  });

  return storeState;
}
