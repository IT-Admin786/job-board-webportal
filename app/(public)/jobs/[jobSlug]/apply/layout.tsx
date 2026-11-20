import type { ReactNode } from "react";

import { StepperProvider } from "@/components/context";

export default function JobApplyLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <StepperProvider>{children}</StepperProvider>;
}
