"use client";

import { CircleCheck, MailCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Logo } from "@/components/layout";
import { Button, Card, CardHeader, CardTitle } from "@/components/ui";

import { verifyCandidateEmail } from "@/lib/api";
import { PATHS } from "@/lib/constants";
import { getApiMessage } from "@/lib/utils";

interface CandidateVerifyEmailProps {
  token: string;
}

export function CandidateVerifyEmail({ token }: CandidateVerifyEmailProps) {
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const onVerify = async () => {
    setIsVerifying(true);
    const response = await verifyCandidateEmail(token);
    setIsVerifying(false);

    if (response.success) {
      toast.success(getApiMessage(response));
      setIsVerified(true);
    } else {
      toast.error(getApiMessage(response));
    }
  };

  const StatusIcon = isVerified ? CircleCheck : MailCheck;

  return (
    <Card padded="md" className="flex w-full max-w-md flex-col gap-5">
      <Logo href={PATHS.HOME} className="self-center" />
      <CardHeader className="flex flex-col items-center gap-2 text-center">
        <span
          className="flex size-14 items-center justify-center rounded-full bg-success-100 text-success-600"
          aria-hidden="true"
        >
          <StatusIcon size={24} />
        </span>
        <CardTitle className="text-heading-lg font-bold">
          {isVerified ? "Email verified" : "Verify your email address"}
        </CardTitle>
        <p
          className="text-body-md font-normal text-muted-foreground"
          aria-live="polite"
        >
          {isVerified
            ? "Your email address is confirmed. You're all set."
            : "Confirm this email address belongs to your candidate account."}
        </p>
      </CardHeader>

      {isVerified ? (
        <Button href={PATHS.HOME} fullWidth>
          Continue
        </Button>
      ) : (
        <Button fullWidth loading={isVerifying} onClick={onVerify}>
          Verify Email
        </Button>
      )}
    </Card>
  );
}
