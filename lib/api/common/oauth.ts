import { OAuthProviderEnum, OAuthScopeEnum } from "@/lib/types";
import { env } from "@/env";

export function redirectToOAuth(
  scope: OAuthScopeEnum,
  provider: OAuthProviderEnum,
) {
  const { NEXT_PUBLIC_API_URL, NEXT_PUBLIC_API_VER } = env;

  window.location.assign(
    `${NEXT_PUBLIC_API_URL}/${NEXT_PUBLIC_API_VER}/auth/${scope}/${provider}`,
  );
}
