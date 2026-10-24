import { StateCreator } from "zustand";

import { EMPLOYER_ROLE } from "@/lib/constants";
import { Auth } from "@/lib/schemas";
import { AppState } from "@/lib/types/slice";

export const createAuthSlice: (
  initialState: Auth,
) => StateCreator<AppState, [], [], Pick<AppState, "auth">> = (
  initialState,
) => {
  return (set, get) => ({
    auth: {
      ...initialState,
      isAuthenticated: () => {
        const contact = get().auth.contact;
        return contact !== undefined && contact !== null;
      },
      isEmployer: () => get().auth.contact?.role?.name === EMPLOYER_ROLE,
      initializeAuth: (auth: Auth) =>
        set((state) => ({ auth: { ...state.auth, ...auth } })),
    },
  });
};
