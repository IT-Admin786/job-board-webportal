import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { PATHS } from "@/lib/constants";
import { emailOtpRequestSchema } from "@/lib/schemas";
import { CandidateVerifyOtpForm } from "./candidate-verify-otp-form";

export const metadata: Metadata = {
  title: "Verify Your Email",
  description: "Enter the code sent to your email to sign in.",
};

interface CandidateVerifyOtpPageProps {
  searchParams: Promise<{ email?: string }>;
}

export default async function CandidateVerifyOtpPage({
  searchParams,
}: CandidateVerifyOtpPageProps) {
  const { data, success } = emailOtpRequestSchema.safeParse(await searchParams);

  if (!success) {
    redirect(PATHS.CANDIDATE.EMAIL_SIGN_IN);
  }

  return <CandidateVerifyOtpForm email={data.email} />;
}
