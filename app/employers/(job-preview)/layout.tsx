import type { ReactNode } from "react";

export default function EmployerJobPreviewLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-background">{children}</div>
  );
}
