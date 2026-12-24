import { redirectToOAuth } from "@/lib/api/common/oauth";
import { saveProfileRecord } from "@/lib/api/common/profile-record";
import { api } from "@/lib/api/common/request";
import {
  EMPLOYER_ACCOUNT_API_PATH,
  EMPLOYER_PROFILE_PHOTO_FIELD_NAME,
  EMPLOYER_SCHOOL_API_PATH,
} from "@/lib/constants";
import {
  ApiEmployerAccount,
  employerAccountApiSchema,
  EmployerSignIn,
  EmployerSignUp,
  VerifyEmailOtpPayload,
  VerifyOtp,
} from "@/lib/schemas";
import {
  OAuthProviderEnum,
  OAuthScopeEnum,
  RequestMethod,
  UpdateEmployerAccountPayload,
  UpdateEmployerSchoolPayload,
} from "@/lib/types";
import { handleApiError } from "@/lib/utils";

type SignUpEmployerPayload = Omit<EmployerSignUp, "agreedToTerms">;

export async function signUpEmployer(
  payload: SignUpEmployerPayload,
): Promise<ApiResponse> {
  try {
    const response = await api<SignUpEmployerPayload>({
      path: "/employer",
      method: RequestMethod.POST,
      body: payload,
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function sendEmployerOtp(
  payload: EmployerSignIn,
): Promise<ApiResponse> {
  try {
    const response = await api<EmployerSignIn>({
      path: "/auth/employer/email-login",
      method: RequestMethod.POST,
      body: payload,
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function resendEmployerOtp(
  payload: EmployerSignIn,
): Promise<ApiResponse> {
  try {
    const response = await api<EmployerSignIn>({
      path: "/auth/employer/resend-email-login-otp",
      method: RequestMethod.POST,
      body: payload,
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function verifyEmployerOtp({
  email,
  otp,
}: EmployerSignIn & VerifyOtp): Promise<ApiResponse> {
  try {
    const response = await api<VerifyEmailOtpPayload>({
      path: "/auth/employer/verify-email-login",
      method: RequestMethod.POST,
      body: { email, otp: Number(otp.join("")) },
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function signOutEmployer(): Promise<ApiResponse> {
  try {
    const response = await api({
      path: "/auth/employer/logout",
      method: RequestMethod.POST,
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export function employerGoogleLogIn() {
  redirectToOAuth(OAuthScopeEnum.EMPLOYER, OAuthProviderEnum.GOOGLE);
}

export function employerLinkedInLogIn() {
  redirectToOAuth(OAuthScopeEnum.EMPLOYER, OAuthProviderEnum.LINKEDIN);
}

/** Saves the signed-in employer's account. A JSON PUT keeps its `null`s, which clear fields. */
export function updateEmployerAccount(
  payload: UpdateEmployerAccountPayload,
): Promise<ApiResponse<ApiEmployerAccount>> {
  return saveProfileRecord(
    EMPLOYER_ACCOUNT_API_PATH,
    RequestMethod.PUT,
    payload,
    employerAccountApiSchema,
  );
}

export function updateEmployerProfilePhoto(
  photo: File,
): Promise<ApiResponse<ApiEmployerAccount>> {
  const formData = new FormData();
  formData.append(EMPLOYER_PROFILE_PHOTO_FIELD_NAME, photo);

  return saveProfileRecord(
    EMPLOYER_ACCOUNT_API_PATH,
    RequestMethod.PUT,
    formData,
    employerAccountApiSchema,
  );
}

export async function updateEmployerSchool(
  payload: UpdateEmployerSchoolPayload,
): Promise<ApiResponse> {
  try {
    return await api({
      path: EMPLOYER_SCHOOL_API_PATH,
      method: RequestMethod.PUT,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
