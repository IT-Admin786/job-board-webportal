"use client";

import { createContext, useContext, useState } from "react";
import { useStore } from "zustand";

import { configInitialState } from "@/lib/constants";
import { Config, configSchema } from "@/lib/schemas";
import { ApiConfig } from "@/lib/schemas/system-config";
import { AppInitState } from "@/lib/types/slice";
import { debugLog } from "@/lib/utils";
import { AppStore, createAppStore } from "@/stores/use-app-store";

type AppStoreProviderProps = {
  children: React.ReactNode;
  response: ApiPaginationResponse<ApiConfig[]>;
};

export const AppStoreContext = createContext<AppStore | null>(null);

export function AppStoreProvider({
  response,
  children,
}: AppStoreProviderProps) {
  const [appStore] = useState<AppStore>(() => {
    let config: AppInitState = configInitialState;

    if (response.data) {
      const configList = response.data;

      const {
        data: configData,
        success,
        error,
      } = configSchema.safeParse(
        Object.fromEntries(
          configList.map((c) => {
            let value: boolean | string | number = c.configValue;

            switch (c.inputType) {
              case "boolean":
                value = value === "true";
                break;
              case "number":
                value = Number(value);
                break;
            }

            return [c.configKey.trim(), value];
          }),
        ),
      );

      if (success) {
        config = { ...config, ...configData };
      } else {
        debugLog.error(
          "Failed to parse config returned from the backend: ",
          error,
        );
      }
    }

    return createAppStore(config);
  });

  return (
    <AppStoreContext.Provider value={appStore}>
      {children}
    </AppStoreContext.Provider>
  );
}

type UseSystemConfigKeyProp<K extends keyof Config> = {
  key: K;
};

type UseSystemConfigUndefinedProps = {
  key?: undefined;
};

type UseSystemConfigProps = {
  key?: keyof Config;
};

export function useSystemConfig<K extends keyof Config>(
  options: UseSystemConfigKeyProp<K>,
): Config[K];
export function useSystemConfig(
  options?: UseSystemConfigUndefinedProps,
): Config;
export function useSystemConfig(options?: UseSystemConfigProps) {
  const appStore = useContext(AppStoreContext);

  if (!appStore) throw new Error("AppStoreContext not found");

  const { key } = options ?? {};

  const storeState = useStore(appStore, (state) => {
    if (key) {
      return state[key];
    }
    return configSchema.parse(state);
  });

  return storeState;
}
