import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { PATHS } from "@/lib/constants";
import { CandidateVerifyEmail } from "./candidate-verify-email";

export const metadata: Metadata = {
  title: "Verify Your Email",
  description: "Confirm the email address on your Rolenaro candidate account.",
};

interface CandidateVerifyEmailPageProps {
  searchParams: Promise<{ token?: string }>;
}

export default async function CandidateVerifyEmailPage({
  searchParams,
}: CandidateVerifyEmailPageProps) {
  const { token } = await searchParams;

  if (!token) {
    redirect(PATHS.HOME);
  }

  return <CandidateVerifyEmail token={token} />;
}
