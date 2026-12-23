import {
  CONTACT_DOCUMENTS_LIMIT,
  CONTACT_DOCUMENTS_MAX_PAGES,
  DEFAULT_API_ERROR_MESSAGE,
} from "@/lib/constants";
import {
  ApiContactDocument,
  contactDocumentApiDataSchema,
} from "@/lib/schemas";
import { handleApiError } from "@/lib/utils";
import serverApi from "./common/server-request";

/**
 * Every document of the signed-in candidate, read on the server for a page's
 * first render. Pages until one comes back short, as the API caps `limit`.
 */
export async function getContactDocumentsOnServer(): Promise<
  ApiResponse<ApiContactDocument[]>
> {
  try {
    const documents: ApiContactDocument[] = [];

    for (let page = 1; page <= CONTACT_DOCUMENTS_MAX_PAGES; page += 1) {
      const response: ApiPaginationResponse<unknown> = await serverApi({
        path: "/contact-documents",
        query: { page: String(page), limit: String(CONTACT_DOCUMENTS_LIMIT) },
      });

      if (!response.success) {
        return { ...response, data: undefined };
      }

      const pageDocuments =
        response.data == null
          ? []
          : contactDocumentApiDataSchema.parse(response.data);
      documents.push(...pageDocuments);

      const hasMore =
        pageDocuments.length === CONTACT_DOCUMENTS_LIMIT &&
        (response.total === undefined || documents.length < response.total);

      if (!hasMore) {
        return { ...response, data: documents };
      }
    }

    return { success: false, message: DEFAULT_API_ERROR_MESSAGE };
  } catch (e) {
    return handleApiError(e);
  }
}
