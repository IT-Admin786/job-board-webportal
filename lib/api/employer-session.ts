import serverApi from "@/lib/api/common/server-request";
import { Employer, employerSchema } from "@/lib/schemas";
import { handleApiError } from "@/lib/utils";

/** Not wrapped in handleApiError: a request that can't reach the API throws, so the error boundary shows it instead of a sign-out redirect. */
export async function verifyEmployer(): Promise<ApiResponse<Employer>> {
  const response = await serverApi({ path: "/auth/employer/me" });

  return {
    ...response,
    data: employerSchema.safeParse(response?.data).data,
  };
}

/** The signed-in employer for the app store; a failed request just means no employer, so it never breaks a page. */
export async function getEmployerDetails(): Promise<ApiResponse<Employer>> {
  try {
    return await verifyEmployer();
  } catch (e) {
    return handleApiError(e);
  }
}
