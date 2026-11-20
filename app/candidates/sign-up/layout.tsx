import type { ReactNode } from "react";

import { Logo } from "@/components/layout";
import { Card } from "@/components/ui";

import { PATHS } from "@/lib/constants";

export default function CandidateSignUpLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted px-4 py-6">
      <Card padded="md" className="flex w-full max-w-2xl flex-col gap-4">
        <Logo href={PATHS.HOME} className="self-center" />
        {children}
      </Card>
    </main>
  );
}
