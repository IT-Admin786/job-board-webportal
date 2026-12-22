import { CANDIDATE_PROFILE_API_PATH } from "@/lib/constants";
import { ApiCandidateProfile, candidateProfileApiSchema } from "@/lib/schemas";
import { handleApiError } from "@/lib/utils";
import serverApi from "./common/server-request";

/** The signed-in candidate's full profile, read on the server for a page's first render. */
export async function getCandidateProfileOnServer(): Promise<
  ApiResponse<ApiCandidateProfile>
> {
  try {
    const response: ApiResponse<unknown> = await serverApi({
      path: CANDIDATE_PROFILE_API_PATH,
    });

    return {
      ...response,
      data:
        response.data == null
          ? undefined
          : candidateProfileApiSchema.parse(response.data),
    };
  } catch (e) {
    return handleApiError(e);
  }
}
