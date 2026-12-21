import {
  SIDEBAR_COOKIE_NAME,
  SIDEBAR_SCOPE_COOKIE_NAME,
} from "@/lib/constants/common";
import type { DashboardScopeEnum } from "@/lib/types";

interface CookieReader {
  get: (name: string) => { value: string } | undefined;
}

/** Opens the sidebar only when this dashboard was the last one to toggle it. */
export function getDefaultSidebarOpen(
  cookieStore: CookieReader,
  scope: DashboardScopeEnum,
) {
  return (
    cookieStore.get(SIDEBAR_COOKIE_NAME)?.value === "true" &&
    cookieStore.get(SIDEBAR_SCOPE_COOKIE_NAME)?.value === scope
  );
}
