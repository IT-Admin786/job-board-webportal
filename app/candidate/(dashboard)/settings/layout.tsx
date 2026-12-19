import type { ReactNode } from "react";

import { SettingsNav } from "@/components/settings";

import { DashboardScopeEnum } from "@/lib/types";

export default function CandidateSettingsLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <>
      <SettingsNav scope={DashboardScopeEnum.CANDIDATE} />
      {children}
    </>
  );
}
