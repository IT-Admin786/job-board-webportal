"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";

import {
  deleteContactDocument,
  setPrimaryContactDocument,
  uploadContactDocuments,
  uploadResume,
} from "@/lib/api";
import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import { ContactDocumentSection, ContactDocumentTypeEnum } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

interface UploadVariables {
  section: ContactDocumentSection;
  files: File[];
}

function assertSuccess<TData>(
  response: ApiResponse<TData>,
): ApiResponse<TData> {
  if (!response.success) {
    const message = getApiMessage(response);
    throw new Error(message === "" ? DEFAULT_API_ERROR_MESSAGE : message);
  }

  return response;
}

/**
 * Upload, set-primary and delete for the signed-in candidate's documents.
 * Pages read documents on the server, so each success refreshes them.
 */
export function useContactDocumentActions() {
  const router = useRouter();
  const [isRefreshing, startRefresh] = useTransition();

  const handleSuccess = (result: Pick<ApiResponse, "message">) => {
    toast.success(getApiMessage(result));
    startRefresh(() => router.refresh());
  };

  const handleError = (error: Error) => toast.error(error.message);

  const upload = useMutation({
    mutationFn: async ({ section, files }: UploadVariables) =>
      section.type === ContactDocumentTypeEnum.RESUME
        ? assertSuccess(await uploadResume(section, files[0]))
        : assertSuccess(await uploadContactDocuments(section, files)),
    onSuccess: handleSuccess,
    onError: handleError,
  });

  const setPrimary = useMutation({
    mutationFn: async (contactDocumentId: string) =>
      assertSuccess(await setPrimaryContactDocument(contactDocumentId)),
    onSuccess: handleSuccess,
    onError: handleError,
  });

  const remove = useMutation({
    mutationFn: async (contactDocumentId: string) =>
      assertSuccess(await deleteContactDocument(contactDocumentId)),
    onSuccess: handleSuccess,
    onError: handleError,
  });

  return { upload, setPrimary, remove, isRefreshing };
}
