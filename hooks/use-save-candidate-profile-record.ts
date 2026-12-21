"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { getApiMessage } from "@/lib/utils";

/** Saves one record of the signed-in candidate's profile and reports the result in a toast. */
export function useSaveCandidateProfileRecord<TPayload, TData>(
  save: (payload: TPayload) => Promise<ApiResponse<TData>>,
) {
  return useMutation({
    mutationFn: save,
    onSuccess: (response) => {
      if (response.success) {
        toast.success(getApiMessage(response));
      } else {
        toast.error(getApiMessage(response));
      }
    },
  });
}
