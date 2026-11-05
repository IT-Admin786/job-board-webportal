import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { EmployerLayout, EmployerSessionTimer } from "@/components/employer";

import { isEmployerSessionExpired } from "@/lib/api";
import { EMPLOYER_ACCESS_TOKEN_COOKIE, PATHS } from "@/lib/constants";
import { getJwtExpiresInMs } from "@/lib/utils";

export default async function EmployerDashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(EMPLOYER_ACCESS_TOKEN_COOKIE)?.value;

  if (!accessToken || (await isEmployerSessionExpired())) {
    redirect(PATHS.EMPLOYER.SESSION_EXPIRED);
  }

  return (
    <EmployerLayout>
      <EmployerSessionTimer expiresInMs={getJwtExpiresInMs(accessToken)} />
      {children}
    </EmployerLayout>
  );
}
