import { Suspense, type ReactNode } from "react";

import { PageLoader } from "@/components/common";
import { EmployerLayout, EmployerProvider } from "@/components/employer";

export default function EmployerDashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <Suspense fallback={<PageLoader message="Loading employer dashboard..." />}>
      <EmployerProvider>
        <EmployerLayout>{children}</EmployerLayout>
      </EmployerProvider>
    </Suspense>
  );
}
