import { cookies } from "next/headers";
import type { ReactNode } from "react";

import { CandidateLayout } from "@/components/candidate";

import { DashboardScopeEnum } from "@/lib/types";
import { getDefaultSidebarOpen } from "@/lib/utils";

export default async function CandidateDashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const cookieStore = await cookies();
  const defaultSidebarOpen = getDefaultSidebarOpen(
    cookieStore,
    DashboardScopeEnum.CANDIDATE,
  );

  return (
    <CandidateLayout defaultSidebarOpen={defaultSidebarOpen}>
      <div className="flex flex-col gap-6 p-4 md:p-8">{children}</div>
    </CandidateLayout>
  );
}
