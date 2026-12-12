import { cookies } from "next/headers";
import type { ReactNode } from "react";

import { EmployerLayout } from "@/components/employer";

import { DashboardScopeEnum } from "@/lib/types";
import { getDefaultSidebarOpen } from "@/lib/utils";

export default async function EmployerDashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const cookieStore = await cookies();
  const defaultSidebarOpen = getDefaultSidebarOpen(
    cookieStore,
    DashboardScopeEnum.EMPLOYER,
  );

  return (
    <EmployerLayout defaultSidebarOpen={defaultSidebarOpen}>
      {children}
    </EmployerLayout>
  );
}
