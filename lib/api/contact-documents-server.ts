import { CONTACT_DOCUMENTS_LIMIT } from "@/lib/constants";
import {
  ApiContactDocument,
  contactDocumentApiDataSchema,
} from "@/lib/schemas";
import { handleApiError } from "@/lib/utils";
import serverApi from "./common/server-request";

/** The signed-in candidate's documents, read on the server for a page's first render. */
export async function getContactDocumentsOnServer(): Promise<
  ApiPaginationResponse<ApiContactDocument[]>
> {
  try {
    const response: ApiPaginationResponse<unknown> = await serverApi({
      path: "/contact-documents",
      query: { limit: CONTACT_DOCUMENTS_LIMIT },
    });

    return {
      ...response,
      data:
        response.data == null
          ? []
          : contactDocumentApiDataSchema.parse(response.data),
    };
  } catch (e) {
    return handleApiError(e);
  }
}
