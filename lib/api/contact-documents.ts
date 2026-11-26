import { CONTACT_DOCUMENTS_LIMIT } from "@/lib/constants";
import {
  ApiContactDocument,
  contactDocumentApiDataSchema,
  contactDocumentApiSchema,
} from "@/lib/schemas";
import { ContactDocumentSection, RequestMethod } from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { env } from "@/env";
import { api } from "./common/request";

export async function getContactDocuments(): Promise<
  ApiPaginationResponse<ApiContactDocument[]>
> {
  try {
    const response = await api({
      path: "/contact-documents",
      query: { limit: CONTACT_DOCUMENTS_LIMIT },
    });

    return {
      ...response,
      data: response?.data
        ? contactDocumentApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function uploadResume(
  { uploadPath, uploadFieldName }: ContactDocumentSection,
  file: File,
): Promise<ApiResponse<ApiContactDocument>> {
  try {
    const formData = new FormData();
    formData.append(uploadFieldName, file);

    const response = await api({
      path: uploadPath,
      method: RequestMethod.POST,
      body: formData,
    });

    return {
      ...response,
      data: response?.data
        ? contactDocumentApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function uploadContactDocuments(
  { uploadPath, uploadFieldName }: ContactDocumentSection,
  files: File[],
): Promise<ApiResponse<ApiContactDocument[]>> {
  try {
    const formData = new FormData();
    files.forEach((file) => formData.append(uploadFieldName, file));

    const response = await api({
      path: uploadPath,
      method: RequestMethod.POST,
      body: formData,
    });

    return {
      ...response,
      data: response?.data
        ? contactDocumentApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function setPrimaryContactDocument(
  contactDocumentId: string,
): Promise<ApiResponse<ApiContactDocument>> {
  try {
    const response = await api({
      path: `/contact-documents/${contactDocumentId}/primary`,
      method: RequestMethod.PATCH,
    });

    return {
      ...response,
      data: response?.data
        ? contactDocumentApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteContactDocument(
  contactDocumentId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/contact-documents/${contactDocumentId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

/** The backend redirects this URL to the file, so it can be opened directly. */
export function getContactDocumentDownloadUrl(contactDocumentId: string) {
  const { NEXT_PUBLIC_API_URL, NEXT_PUBLIC_API_VER } = env;

  return `${NEXT_PUBLIC_API_URL}/${NEXT_PUBLIC_API_VER}/contact-documents/${contactDocumentId}/download`;
}
