import { Route } from "next";
import { NextRequest, NextResponse } from "next/server";

import { PATHS } from "@/lib/constants";

export function proxy(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  const url = req.nextUrl;
  const isEmployerAuthenticated = req.cookies.has("employer_access_token");

  const EMPLOYER_AUTH_ROUTES: string[] = [
    PATHS.EMPLOYER.SIGN_UP,
    PATHS.EMPLOYER.SIGN_IN,
    PATHS.EMPLOYER.VERIFY_OTP,
  ] satisfies Route[];

  const EMPLOYER_PROTECTED_ROUTES: string[] = [
    PATHS.EMPLOYER.DASHBOARD,
    PATHS.EMPLOYER.JOBS,
    PATHS.EMPLOYER.APPLICATIONS,
    PATHS.EMPLOYER.POST_JOB,
    PATHS.EMPLOYER.PROFILE_OVERVIEW,
    PATHS.EMPLOYER.NOTIFICATIONS,
    PATHS.EMPLOYER.SETTINGS,
  ] satisfies Route[];

  const isCandidateAuthenticated =
    req.cookies.has("contact_access_token") || isEmployerAuthenticated;

  const CANDIDATE_PROTECTED_ROUTES: string[] = [
    PATHS.CANDIDATE.PROFILE_OVERVIEW,
    PATHS.CANDIDATE.RESUME_AND_DOCUMENTS,
    PATHS.CANDIDATE.APPLICATIONS,
    PATHS.CANDIDATE.NOTIFICATIONS,
    PATHS.CANDIDATE.SETTINGS,
  ] satisfies Route[];

  const isCandidateProtectedRoute = CANDIDATE_PROTECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
  const areCandidateRoutesAllowed =
    isCandidateAuthenticated || isEmployerAuthenticated;

  if (isCandidateProtectedRoute && !areCandidateRoutesAllowed) {
    return NextResponse.redirect(new URL(PATHS.CANDIDATE.SIGN_IN, url));
  }

  if (isEmployerAuthenticated) {
    if (EMPLOYER_AUTH_ROUTES.includes(pathname)) {
      return NextResponse.redirect(new URL(PATHS.EMPLOYER.DASHBOARD, url));
    }
  } else {
    const isProtectedRoute = EMPLOYER_PROTECTED_ROUTES.some(
      (route) => pathname === route || pathname.startsWith(`${route}/`),
    );

    if (isProtectedRoute) {
      return NextResponse.redirect(new URL(PATHS.EMPLOYER.SIGN_IN, url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/employers/:path*",
    "/candidate/:path*",
    "/jobs/applications/:path*",
  ],
};

// export const config = {
//   matcher: [
//     /*
//      * Match all request paths except for the ones starting with:
//      * - api (API routes)
//      * - _next/static (static files)
//      * - _next/image (image optimization files)
//      * - favicon.ico (favicon file)
//      */
//     '/((?!api|_next/static|_next/image|favicon.ico).*)',
//   ],
// }
