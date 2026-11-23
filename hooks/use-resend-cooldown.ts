import { useEffect, useState } from "react";

import { OTP_RESEND_COOLDOWN_IN_SECONDS } from "@/lib/constants";

export function useResendCooldown(
  cooldownInSeconds = OTP_RESEND_COOLDOWN_IN_SECONDS,
) {
  const [secondsUntilResend, setSecondsUntilResend] =
    useState(cooldownInSeconds);

  useEffect(() => {
    if (secondsUntilResend <= 0) return;

    const timeout = setTimeout(
      () => setSecondsUntilResend((seconds) => seconds - 1),
      1000,
    );

    return () => clearTimeout(timeout);
  }, [secondsUntilResend]);

  const countdown = `${Math.floor(secondsUntilResend / 60)}:${String(
    secondsUntilResend % 60,
  ).padStart(2, "0")}`;

  return {
    canResend: secondsUntilResend <= 0,
    countdown,
    restartCooldown: () => setSecondsUntilResend(cooldownInSeconds),
  };
}
