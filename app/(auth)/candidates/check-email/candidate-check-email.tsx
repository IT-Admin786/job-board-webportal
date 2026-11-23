"use client";

import { MailCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Logo } from "@/components/layout";
import { Button, Card, CardHeader, CardTitle } from "@/components/ui";

import { resendCandidateVerificationEmail } from "@/lib/api";
import { PATHS } from "@/lib/constants";
import { getApiMessage } from "@/lib/utils";
import { useResendCooldown } from "@/hooks";

interface CandidateCheckEmailProps {
  email: string;
}

export function CandidateCheckEmail({ email }: CandidateCheckEmailProps) {
  const { canResend, countdown, restartCooldown } = useResendCooldown();
  const [isResending, setIsResending] = useState(false);

  const onResend = async () => {
    setIsResending(true);
    const response = await resendCandidateVerificationEmail({ email });
    setIsResending(false);

    if (response.success) {
      toast.success(getApiMessage(response));
      restartCooldown();
    } else {
      toast.error(getApiMessage(response));
    }
  };

  return (
    <Card padded="md" className="flex w-full max-w-md flex-col gap-5">
      <Logo href={PATHS.HOME} className="self-center" />

      <CardHeader className="flex flex-col items-center gap-2 text-center">
        <span
          className="flex size-14 items-center justify-center rounded-full bg-success-100 text-success-600"
          aria-hidden="true"
        >
          <MailCheck size={24} />
        </span>
        <CardTitle className="text-heading-lg font-bold">
          Check your email
        </CardTitle>
        <p className="text-body-md font-normal text-muted-foreground">
          We sent a verification link to{" "}
          <span className="font-semibold text-foreground">{email}</span>. Open
          it to verify your account.
        </p>
      </CardHeader>

      <Button href={PATHS.HOME} fullWidth>
        Continue
      </Button>

      <p className="flex items-center justify-center gap-1 text-body-sm">
        <span className="text-muted-foreground">
          Didn&apos;t receive the email?
        </span>
        {!canResend ? (
          <span className="text-muted-foreground" aria-live="polite">
            Resend in {countdown}
          </span>
        ) : (
          <Button
            type="button"
            variant="link"
            size="sm"
            loading={isResending}
            onClick={onResend}
          >
            Resend link
          </Button>
        )}
      </p>
    </Card>
  );
}
