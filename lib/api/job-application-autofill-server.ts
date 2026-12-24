import { JOB_APPLICATION_AUTOFILL_API_PATH } from "@/lib/constants/job-applications";
import {
  jobApplicationAutofillApiSchema,
  JobApplicationInput,
} from "@/lib/schemas";
import { getJobApplicationAutofillValues, handleApiError } from "@/lib/utils";
import serverApi from "./common/server-request";
import { getContactDocumentsOnServer } from "./contact-documents-server";

/**
 * The signed-in candidate's saved data as application form values, read on the
 * server for the form's first render. The autofill has no file names, so they
 * come from the candidate's documents.
 */
export async function getJobApplicationAutofillOnServer(): Promise<
  ApiResponse<Partial<JobApplicationInput>>
> {
  try {
    const [response, documentsResponse]: [
      ApiResponse<unknown>,
      Awaited<ReturnType<typeof getContactDocumentsOnServer>>,
    ] = await Promise.all([
      serverApi({ path: JOB_APPLICATION_AUTOFILL_API_PATH }),
      getContactDocumentsOnServer(),
    ]);

    return {
      ...response,
      data:
        response.data == null
          ? undefined
          : getJobApplicationAutofillValues(
              jobApplicationAutofillApiSchema.parse(response.data),
              documentsResponse.data ?? [],
            ),
    };
  } catch (e) {
    return handleApiError(e);
  }
}
