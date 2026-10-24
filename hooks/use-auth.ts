import { useContext } from "react";
import { useStore } from "zustand";

import { AppStoreContext } from "@/components/context/app-store-provider";

import { AuthState } from "@/lib/types/slice";

type UseAuthKeyProp<K extends keyof AuthState> = {
  key: K;
};

type UseAuthUndefinedProps = {
  key?: undefined;
};

type UseAuthProps = {
  key?: keyof AuthState;
};

export function useAuth<K extends keyof AuthState>(
  options: UseAuthKeyProp<K>,
): AuthState[K];
export function useAuth(options?: UseAuthUndefinedProps): AuthState;
export function useAuth(options?: UseAuthProps) {
  const appStore = useContext(AppStoreContext);

  if (!appStore) throw new Error("AppStoreContext not found");

  const { key } = options ?? {};

  const storeState = useStore(appStore, (state) => {
    if (key) {
      return state.auth[key];
    }
    return state.auth;
  });

  return storeState;
}
