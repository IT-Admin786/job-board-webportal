import { candidateSignInPayload, CandidateSignUp } from "@/lib/schemas";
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
      path: "/candidate",
      method: RequestMethod.POST,
      body: payload,
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function signInCandidate({
  email,
  password,
}: candidateSignInPayload): Promise<ApiResponse> {
  try {
    const response = await api<candidateSignInPayload>({
      path: "/auth/contact/login",
      method: RequestMethod.POST,
      body: { email, password },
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
