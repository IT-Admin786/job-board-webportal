import {
  EmployerSignIn,
  EmployerSignUp,
  EmployerVerifyOtp,
} from "@/lib/schemas";
import { RequestMethod } from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { api } from "./common/request";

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

export type VerifyEmployerOtpPayload = EmployerSignIn & { otp: number };

export async function verifyEmployerOtp({
  email,
  otp,
}: EmployerSignIn & EmployerVerifyOtp): Promise<ApiResponse> {
  try {
    const response = await api<VerifyEmployerOtpPayload>({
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
