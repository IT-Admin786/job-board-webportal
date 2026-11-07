import type { ReactNode } from "react";

import { EmployerAuthGuard, EmployerLayout } from "@/components/employer";

export default function EmployerDashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <EmployerAuthGuard>
      <EmployerLayout>{children}</EmployerLayout>
    </EmployerAuthGuard>
  );
}
