import type { ReactNode } from "react";

import { EmployerSidebar } from "@/components/employer/employer-sidebar/employer-sidebar";
import { EmployerTopBar } from "@/components/employer/employer-top-bar/employer-top-bar";

interface EmployerLayoutProps {
  children: ReactNode;
}

export function EmployerLayout({ children }: EmployerLayoutProps) {
  return (
    <div className="flex min-h-screen bg-background">
      <EmployerSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <EmployerTopBar />
        <main className="flex-1 overflow-y-auto bg-background">{children}</main>
      </div>
    </div>
  );
}
