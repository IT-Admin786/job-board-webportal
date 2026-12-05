import type { ReactNode } from "react";

import { SidebarInset, SidebarProvider } from "@/components/ui";

import { EmployerSidebar } from "./employer-sidebar";
import { EmployerTopBar } from "./employer-top-bar";

interface EmployerLayoutProps {
  children: ReactNode;
  defaultSidebarOpen?: boolean;
}

export function EmployerLayout({
  children,
  defaultSidebarOpen = false,
}: EmployerLayoutProps) {
  return (
    <SidebarProvider defaultOpen={defaultSidebarOpen} className="bg-background">
      <EmployerSidebar />

      <SidebarInset>
        <EmployerTopBar />
        <main className="flex-1 bg-background">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
