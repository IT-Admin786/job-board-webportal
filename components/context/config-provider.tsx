"use client";

import { createContext, useState } from "react";

import { configInitialState } from "@/lib/constants";
import { configSchema } from "@/lib/schemas";
import { ApiConfig } from "@/lib/schemas/system-config";
import { AppInitState } from "@/lib/types/slice";
import { debugLog } from "@/lib/utils";
import { AppStore, createAppStore } from "@/stores/use-app-store";

type ConfigProviderProps = {
  children: React.ReactNode;
  response: ApiPaginationResponse<ApiConfig[]>;
};

export const SystemConfigContext = createContext<AppStore | null>(null);

export function ConfigProvider({ response, children }: ConfigProviderProps) {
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

            return [c.configKey, value];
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
    <SystemConfigContext.Provider value={appStore}>
      {children}
    </SystemConfigContext.Provider>
  );
}
