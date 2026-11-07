import serverApi from "@/lib/api/common/server-request";
import { handleApiError } from "@/lib/utils";

export async function verifyEmployer(): Promise<ApiResponse> {
  try {
    return await serverApi({ path: "/auth/employer/me" });
  } catch (e) {
    return handleApiError(e);
  }
}
