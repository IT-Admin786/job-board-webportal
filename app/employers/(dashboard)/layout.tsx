import { cookies } from "next/headers";
import type { ReactNode } from "react";

import { EmployerLayout } from "@/components/employer";

import { SIDEBAR_COOKIE_NAME } from "@/lib/constants";

export default async function EmployerDashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const cookieStore = await cookies();
  const defaultSidebarOpen =
    cookieStore.get(SIDEBAR_COOKIE_NAME)?.value !== "false";

  return (
    <EmployerLayout defaultSidebarOpen={defaultSidebarOpen}>
      {children}
    </EmployerLayout>
  );
}
