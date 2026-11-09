import serverApi from "@/lib/api/common/server-request";

/** Not wrapped in handleApiError: a request that can't reach the API throws, so the error boundary shows it instead of a sign-out redirect. */
export async function verifyEmployer(): Promise<ApiResponse> {
  return serverApi({ path: "/auth/employer/me" });
}
