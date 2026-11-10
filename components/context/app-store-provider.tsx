"use client";

import { createContext, useState } from "react";

import { Employer } from "@/lib/schemas";
import { ApiConfig } from "@/lib/schemas/system-config";
import { AppStore, createAppStore } from "@/stores/app-store";
import { parseResponseIntoState } from "./parse-app-store";

type AppStoreProviderProps = {
  children: React.ReactNode;
  configResponse: ApiPaginationResponse<ApiConfig[]>;
  employerResponse: ApiResponse<Employer>;
};

export const AppStoreContext = createContext<AppStore | null>(null);

export function AppStoreProvider({
  configResponse,
  employerResponse,
  children,
}: AppStoreProviderProps) {
  const [appStore] = useState<AppStore>(() => {
    const { configData } = parseResponseIntoState({ configResponse });

    return createAppStore({
      systemConfig: configData,
      auth: { contact: employerResponse.data },
    });
  });

  return (
    <AppStoreContext.Provider value={appStore}>
      {children}
    </AppStoreContext.Provider>
  );
}
