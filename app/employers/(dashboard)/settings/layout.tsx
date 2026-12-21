import type { ReactNode } from "react";

import { SettingsNav } from "@/components/settings";

import { DashboardScopeEnum } from "@/lib/types";

export default function EmployerSettingsLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="flex flex-col gap-6 p-4 md:p-8">
      <SettingsNav scope={DashboardScopeEnum.EMPLOYER} />
      {children}
    </div>
  );
}
