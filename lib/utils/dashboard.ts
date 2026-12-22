import {
  PATHS,
  SIDEBAR_COOKIE_NAME,
  SIDEBAR_SCOPE_COOKIE_NAME,
} from "@/lib/constants/common";
import type { DashboardScopeEnum } from "@/lib/types";

interface CookieReader {
  get: (name: string) => { value: string } | undefined;
}

/** Opens the sidebar unless this dashboard was the last one to collapse it. */
export function getDefaultSidebarOpen(
  cookieStore: CookieReader,
  scope: DashboardScopeEnum,
) {
  return !(
    cookieStore.get(SIDEBAR_COOKIE_NAME)?.value === "false" &&
    cookieStore.get(SIDEBAR_SCOPE_COOKIE_NAME)?.value === scope
  );
}

/** The applicant review page, which needs the full width, so it starts with the sidebar collapsed. */
export function isEmployerApplicantReviewPath(pathname: string) {
  return pathname.startsWith(`${PATHS.EMPLOYER.APPLICATIONS}/`);
}
