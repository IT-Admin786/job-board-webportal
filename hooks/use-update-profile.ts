"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import type { SavedProfile } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";

/** Saves the signed-in contact's profile and keeps their name, photo and mobiles in step with whatever was saved. */
export function useUpdateProfile<TPayload>(
  save: (payload: TPayload) => Promise<ApiResponse<SavedProfile>>,
) {
  const contact = useAuth({ key: "contact" });
  const setAuth = useAuth({ key: "setAuth" });

  return useMutation({
    mutationFn: save,
    onSuccess: (response) => {
      if (response.success) {
        toast.success(getApiMessage(response));
      } else {
        toast.error(getApiMessage(response));
      }

      const profile = response.data;
      if (contact != null && profile !== undefined) {
        setAuth({
          contact: {
            ...contact,
            firstName: profile.firstName,
            lastName: profile.lastName,
            profileUrl: profile.profileUrl,
            mobiles: profile.mobiles ?? [],
          },
        });
      }
    },
  });
}
