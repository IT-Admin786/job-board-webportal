import type { ReactNode } from "react";

import { EmployerLayout } from "@/components/employer";

export default function EmployerDashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <EmployerLayout>{children}</EmployerLayout>;
}
