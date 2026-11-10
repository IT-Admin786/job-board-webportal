"use client";

import { useEffect } from "react";

import { Employer } from "@/lib/schemas";
import { useAuth } from "@/hooks";

interface EmployerAuthSyncProps {
  employer?: Employer;
}

/** Puts the employer from /auth/employer/me in the auth store, so employer pages never show a candidate signed in on the same browser. */
export function EmployerAuthSync({ employer }: EmployerAuthSyncProps) {
  const setAuth = useAuth({ key: "setAuth" });

  useEffect(() => {
    if (employer) setAuth({ contact: employer });
  }, [employer, setAuth]);

  return null;
}
