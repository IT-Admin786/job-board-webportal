"use client";

import { useRouter } from "next/navigation";

import { VerifyOtpForm } from "@/components/common";

import { resendCandidateOtp, verifyCandidateOtp } from "@/lib/api";
import { PATHS } from "@/lib/constants";

interface CandidateVerifyOtpFormProps {
  email: string;
}

export function CandidateVerifyOtpForm({ email }: CandidateVerifyOtpFormProps) {
  const router = useRouter();

  return (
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
  );
}
