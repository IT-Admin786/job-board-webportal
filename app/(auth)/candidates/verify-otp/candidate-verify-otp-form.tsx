"use client";

import { useRouter } from "next/navigation";

import { VerifyOtpForm } from "@/components/common";
import { Logo } from "@/components/layout";
import { Card } from "@/components/ui";

import { resendCandidateOtp, verifyCandidateOtp } from "@/lib/api";
import { PATHS } from "@/lib/constants";

interface CandidateVerifyOtpFormProps {
  email: string;
}

export function CandidateVerifyOtpForm({ email }: CandidateVerifyOtpFormProps) {
  const router = useRouter();

  return (
    <Card padded="md" className="flex w-full max-w-md flex-col gap-5">
      <Logo href={PATHS.HOME} className="self-center" />
      <VerifyOtpForm
        email={email}
        changeEmailHref={PATHS.CANDIDATE.EMAIL_SIGN_IN}
        verifyOtp={verifyCandidateOtp}
        resendOtp={resendCandidateOtp}
        onVerified={() => {
          router.replace(PATHS.HOME);
          router.refresh();
        }}
      />
    </Card>
  );
}
