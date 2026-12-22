"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import type { ApiCandidateProfile } from "@/lib/schemas";
import { getApiMessage } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";

/** Saves the signed-in candidate's profile and keeps the signed-in contact's name, photo and mobiles in step. */
export function useUpdateCandidateProfile<TPayload>(
  save: (payload: TPayload) => Promise<ApiResponse<ApiCandidateProfile>>,
) {
  const contact = useAuth({ key: "contact" });
  const setAuth = useAuth({ key: "setAuth" });

  return useMutation({
    mutationFn: save,
    onSuccess: (response) => {
      if (!response.success) {
        toast.error(getApiMessage(response));
        return;
      }

      toast.success(getApiMessage(response));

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
