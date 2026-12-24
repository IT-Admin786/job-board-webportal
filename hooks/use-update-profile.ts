"use client";

import { useMutation } from "@tanstack/react-query";
import { useContext } from "react";
import { toast } from "sonner";

import { AppStoreContext } from "@/components/context/app-store-provider";

import type { SavedProfile } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

/** Saves the signed-in contact's profile and keeps their name, photo and mobiles in step with whatever was saved. */
export function useUpdateProfile<TPayload>(
  save: (payload: TPayload) => Promise<ApiResponse<SavedProfile>>,
) {
  const appStore = useContext(AppStoreContext);

  if (appStore === null) {
    throw new Error("AppStoreContext not found");
  }

  const getLiveContact = () => appStore.getState().auth.contact;

  return useMutation({
    mutationFn: save,
    onMutate: () => ({ savingContactId: getLiveContact()?.contactId }),
    onSuccess: (response, _payload, context) => {
      if (response.success) {
        toast.success(getApiMessage(response));
      } else {
        toast.error(getApiMessage(response));
      }

      const liveContact = getLiveContact();
      const profile = response.data;
      const isSameSession =
        liveContact != null &&
        liveContact.contactId === context.savingContactId;

      if (isSameSession && profile !== undefined) {
        appStore.getState().auth.setAuth({
          contact: {
            ...liveContact,
            firstName: profile.firstName,
            lastName: profile.lastName,
            profileUrl: profile.profileUrl,
            mobiles: profile.mobiles ?? liveContact.mobiles,
          },
        });
      }
    },
  });
}
