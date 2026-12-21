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
  CONTACT_DOCUMENTS_STALE_TIME_MS,
  DEFAULT_API_ERROR_MESSAGE,
} from "@/lib/constants";
import type { ApiContactDocument } from "@/lib/schemas";
import { ContactDocumentSection, ContactDocumentTypeEnum } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";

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

/** The signed-in candidate's documents and the actions on them. */
export function useContactDocuments(
  initialResponse?: ApiPaginationResponse<ApiContactDocument[]>,
) {
  const queryClient = useQueryClient();
  const contactId = useAuth({ key: "contact" })?.contactId;

  const { data: response, isPending } = useQuery({
    queryKey: [...CONTACT_DOCUMENTS_QUERY_KEY, contactId],
    queryFn: () => getContactDocuments(),
    initialData:
      initialResponse?.success === true ? initialResponse : undefined,
    staleTime: (query) =>
      query.state.data?.success === true ? CONTACT_DOCUMENTS_STALE_TIME_MS : 0,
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
