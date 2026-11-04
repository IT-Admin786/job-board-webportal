import type { ReactNode } from "react";

import { StepperProvider } from "@/components/context";

export default function EmployerPostJobLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <StepperProvider>
      <div className="flex min-h-screen flex-col bg-muted">{children}</div>
    </StepperProvider>
  );
}
