"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  deleteContactDocument,
  getContactDocuments,
  setPrimaryContactDocument,
  uploadContactDocuments,
  uploadResume,
} from "@/lib/api";
import {
  CONTACT_DOCUMENTS_QUERY_KEY,
  DEFAULT_API_ERROR_MESSAGE,
} from "@/lib/constants";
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
    throw new Error(getApiMessage(response) || DEFAULT_API_ERROR_MESSAGE);
  }

  return response;
}

/** The signed-in candidate's documents and the actions on them. */
export function useContactDocuments() {
  const queryClient = useQueryClient();

  const { data: response, isPending } = useQuery({
    queryKey: CONTACT_DOCUMENTS_QUERY_KEY,
    queryFn: () => getContactDocuments(),
  });

  const handleSuccess = (result: Pick<ApiResponse, "message">) => {
    toast.success(getApiMessage(result));
    queryClient.invalidateQueries({ queryKey: CONTACT_DOCUMENTS_QUERY_KEY });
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

  return {
    documents: response?.data ?? [],
    isLoading: isPending,
    isError: response?.success === false,
    upload,
    setPrimary,
    remove,
  };
}
