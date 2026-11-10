import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { EmployerAuthSync } from "@/components/employer/employer-auth-sync";

import { verifyEmployer } from "@/lib/api";
import { PATHS } from "@/lib/constants";

interface EmployerProviderProps {
  children: ReactNode;
}

export async function EmployerProvider({ children }: EmployerProviderProps) {
  const { success, data } = await verifyEmployer();

  if (!success) redirect(PATHS.EMPLOYER.SIGN_IN);

  return (
    <>
      <EmployerAuthSync employer={data} />
      {children}
    </>
  );
}
