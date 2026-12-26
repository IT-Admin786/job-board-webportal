import {
  EMPLOYER_PROFILE_API_PATH,
  EMPLOYER_RECRUITING_OVERVIEW_API_PATH,
} from "@/lib/constants";
import {
  ApiEmployerProfile,
  ApiEmployerRecruitingOverview,
  employerProfileApiSchema,
  employerRecruitingOverviewApiSchema,
} from "@/lib/schemas";
import { handleApiError } from "@/lib/utils";
import serverApi from "./common/server-request";

/** The signed-in employer's details, school and work history, read on the server. */
export async function getEmployerProfileOnServer(): Promise<
  ApiResponse<ApiEmployerProfile>
> {
  try {
    const response: ApiResponse<unknown> = await serverApi({
      path: EMPLOYER_PROFILE_API_PATH,
    });

    return {
      ...response,
      data:
        response.data == null
          ? undefined
          : employerProfileApiSchema.parse(response.data),
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** The signed-in employer's latest active jobs and recruiting stats, read on the server. */
export async function getEmployerRecruitingOverviewOnServer(): Promise<
  ApiResponse<ApiEmployerRecruitingOverview>
> {
  try {
    const response: ApiResponse<unknown> = await serverApi({
      path: EMPLOYER_RECRUITING_OVERVIEW_API_PATH,
    });

    return {
      ...response,
      data:
        response.data == null
          ? undefined
          : employerRecruitingOverviewApiSchema.parse(response.data),
    };
  } catch (e) {
    return handleApiError(e);
  }
}
