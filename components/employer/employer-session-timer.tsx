"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

import { signOutEmployer, verifyEmployer } from "@/lib/api";
import {
  EMPLOYER_SESSION_EXPIRED_MESSAGE,
  EMPLOYER_SESSION_TIMER_MIN_DELAY_MS,
  PATHS,
} from "@/lib/constants";
import { useAuth } from "@/hooks";

interface EmployerSessionTimerProps {
  /** Time left on the access token, measured on the server so client clock drift doesn't matter. */
  expiresInMs: number | null;
}

/** Signs the employer out when the session expires, without waiting for a refresh or an action. */
export function EmployerSessionTimer({
  expiresInMs,
}: EmployerSessionTimerProps) {
  const router = useRouter();
  const setAuth = useAuth({ key: "setAuth" });

  useEffect(() => {
    if (expiresInMs === null) return;

    const timeout = setTimeout(
      async () => {
        const response = await verifyEmployer();

        if (response.success) {
          // The session was renewed meanwhile (e.g. signed in again in another tab); re-read its expiry.
          router.refresh();
          return;
        }

        await signOutEmployer();
        setAuth({ contact: null });
        toast.info(EMPLOYER_SESSION_EXPIRED_MESSAGE);
        router.replace(PATHS.EMPLOYER.SIGN_IN);
        router.refresh();
      },
      Math.max(expiresInMs, EMPLOYER_SESSION_TIMER_MIN_DELAY_MS),
    );

    return () => clearTimeout(timeout);
  }, [expiresInMs, router, setAuth]);

  return null;
}
