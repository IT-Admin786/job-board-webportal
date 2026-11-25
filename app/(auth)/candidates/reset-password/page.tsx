import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { PATHS } from "@/lib/constants";
import { CandidateResetPasswordForm } from "./candidate-reset-password-form";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Choose a new password for your Rolenaro candidate account.",
};

interface CandidateResetPasswordPageProps {
  searchParams: Promise<{ token?: string }>;
}

export default async function CandidateResetPasswordPage({
  searchParams,
}: CandidateResetPasswordPageProps) {
  const { token } = await searchParams;

  if (!token) {
    redirect(PATHS.CANDIDATE.FORGOT_PASSWORD);
  }

  return <CandidateResetPasswordForm token={token} />;
}
