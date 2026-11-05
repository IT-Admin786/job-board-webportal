import { NextRequest, NextResponse } from "next/server";

import { EMPLOYER_ACCESS_TOKEN_COOKIE, PATHS } from "@/lib/constants";

/** Clears a dead employer session cookie on the server, so the proxy no longer treats the employer as signed in. */
export function GET(request: NextRequest) {
  const response = NextResponse.redirect(
    new URL(PATHS.EMPLOYER.SIGN_IN, request.url),
  );

  response.cookies.delete(EMPLOYER_ACCESS_TOKEN_COOKIE);

  return response;
}
