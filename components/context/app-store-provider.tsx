"use client";

import { createContext, useEffect, useState } from "react";

import { Contact } from "@/lib/schemas";
import { ApiConfig } from "@/lib/schemas/system-config";
import { AppStore, createAppStore } from "@/stores/app-store";
import { parseResponseIntoState } from "./parse-app-store";

type AppStoreProviderProps = {
  children: React.ReactNode;
  configResponse: ApiPaginationResponse<ApiConfig[]>;
  userResponse: ApiResponse<Contact>;
};

export const AppStoreContext = createContext<AppStore | null>(null);

export function AppStoreProvider({
  configResponse,
  userResponse,
  children,
}: AppStoreProviderProps) {
  const [appStore] = useState<AppStore>(() => {
    const { configData } = parseResponseIntoState({ configResponse });

    return createAppStore({
      systemConfig: configData,
      auth: { contact: userResponse.data },
    });
  });

  useEffect(() => {
    appStore.getState().auth.setAuth({ contact: userResponse.data });
  }, [appStore, userResponse.data]);

  return (
    <AppStoreContext.Provider value={appStore}>
      {children}
    </AppStoreContext.Provider>
  );
}
