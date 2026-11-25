import {
  CandidateForgotPassword,
  CandidateResetPasswordPayload,
  CandidateSignIn,
  CandidateSignUp,
  EmailOtpRequest,
  VerifyEmailOtpPayload,
  VerifyOtp,
} from "@/lib/schemas";
import { OAuthProviderEnum, RequestMethod } from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { env } from "@/env";
import { api } from "./common/request";

type SignUpCandidatePayload = Omit<
  CandidateSignUp,
  "confirmPassword" | "agreedToTerms"
>;

export async function signUpCandidate(
  payload: SignUpCandidatePayload,
): Promise<ApiResponse> {
  try {
    const response = await api<SignUpCandidatePayload>({
      path: "/auth/contact/signup",
      method: RequestMethod.POST,
      body: payload,
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function signInCandidate(
  payload: CandidateSignIn,
): Promise<ApiResponse> {
  try {
    const response = await api<CandidateSignIn>({
      path: "/auth/contact/login",
      method: RequestMethod.POST,
      body: payload,
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function sendCandidateOtp(
  payload: EmailOtpRequest,
): Promise<ApiResponse> {
  try {
    const response = await api<EmailOtpRequest>({
      path: "/auth/contact/email-login",
      method: RequestMethod.POST,
      body: payload,
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function resendCandidateOtp(
  payload: EmailOtpRequest,
): Promise<ApiResponse> {
  try {
    const response = await api<EmailOtpRequest>({
      path: "/auth/contact/resend-email-login-otp",
      method: RequestMethod.POST,
      body: payload,
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function verifyCandidateOtp({
  email,
  otp,
}: EmailOtpRequest & VerifyOtp): Promise<ApiResponse> {
  try {
    const response = await api<VerifyEmailOtpPayload>({
      path: "/auth/contact/verify-email-login",
      method: RequestMethod.POST,
      body: { email, otp: Number(otp.join("")) },
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function verifyCandidateEmail(
  token: string,
): Promise<ApiResponse> {
  try {
    const response = await api<{ token: string }>({
      path: "/auth/contact/verify-email",
      method: RequestMethod.POST,
      body: { token },
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function resendCandidateVerificationEmail(
  payload: EmailOtpRequest,
): Promise<ApiResponse> {
  try {
    const response = await api<EmailOtpRequest>({
      path: "/auth/contact/resend-verification-email",
      method: RequestMethod.POST,
      body: payload,
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function forgotPasswordCandidate(
  payload: CandidateForgotPassword,
): Promise<ApiResponse> {
  try {
    const response = await api<CandidateForgotPassword>({
      path: "/auth/contact/forgot-password",
      method: RequestMethod.POST,
      body: payload,
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function resetPasswordCandidate(
  payload: CandidateResetPasswordPayload,
): Promise<ApiResponse> {
  try {
    const response = await api<CandidateResetPasswordPayload>({
      path: "/auth/contact/reset-password",
      method: RequestMethod.POST,
      body: payload,
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

function redirectToOAuth(provider: OAuthProviderEnum) {
  const { NEXT_PUBLIC_API_URL, NEXT_PUBLIC_API_VER } = env;

  window.location.assign(
    `${NEXT_PUBLIC_API_URL}/${NEXT_PUBLIC_API_VER}/auth/contact/${provider}`,
  );
}

export function CandidateGoogleLogIn() {
  redirectToOAuth(OAuthProviderEnum.GOOGLE);
}

export function CandidateLinkedInLogIn() {
  redirectToOAuth(OAuthProviderEnum.LINKEDIN);
}

export async function signOutCandidate(): Promise<ApiResponse> {
  try {
    const response = await api({
      path: "/auth/contact/logout",
      method: RequestMethod.POST,
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
