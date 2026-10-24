import { Contact, contactSchema } from "@/lib/schemas";
import { handleApiError } from "@/lib/utils";
import serverApi from "./common/server-request";

export async function getContactDetails(): Promise<ApiResponse<Contact>> {
  try {
    const response = await serverApi({
      path: "/auth/contact/me",
    });

    return {
      ...response,
      data: response.data && contactSchema.parse(response.data),
    };
  } catch (e) {
    return handleApiError(e);
  }
}
