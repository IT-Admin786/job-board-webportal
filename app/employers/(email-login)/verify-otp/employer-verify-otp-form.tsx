"use client";

import { useRouter } from "next/navigation";

import { VerifyOtpForm } from "@/components/common";

import { resendEmployerOtp, verifyEmployerOtp } from "@/lib/api";
import { PATHS } from "@/lib/constants";

interface EmployerVerifyOtpFormProps {
  email: string;
}

export function EmployerVerifyOtpForm({ email }: EmployerVerifyOtpFormProps) {
  const router = useRouter();

  return (
    <VerifyOtpForm
      email={email}
      changeEmailHref={PATHS.EMPLOYER.SIGN_IN}
      verifyOtp={verifyEmployerOtp}
      resendOtp={resendEmployerOtp}
      onVerified={() => router.replace(PATHS.EMPLOYER.DASHBOARD)}
    />
  );
}
