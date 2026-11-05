import { api } from "@/lib/api/common/request";
import serverApi from "@/lib/api/common/server-request";
import { UNAUTHORIZED_STATUS_CODE } from "@/lib/constants";
import { handleApiError } from "@/lib/utils";

const EMPLOYER_ME_PATH = "/auth/employer/me";

/** Server-side session check. Only a 401 counts as expired, so an unreachable API doesn't sign the employer out. */
export async function isEmployerSessionExpired() {
  try {
    const response: Response = await serverApi({
      path: EMPLOYER_ME_PATH,
      unwrapResponse: false,
    });

    return response.status === UNAUTHORIZED_STATUS_CODE;
  } catch {
    return false;
  }
}

/** Client-side session check, used when the logout timer fires. */
export async function verifyEmployer(): Promise<ApiResponse> {
  try {
    return await api({ path: EMPLOYER_ME_PATH });
  } catch (e) {
    return handleApiError(e);
  }
}
