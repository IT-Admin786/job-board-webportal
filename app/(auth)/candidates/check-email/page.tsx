import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { PATHS } from "@/lib/constants";
import { emailOtpRequestSchema } from "@/lib/schemas";
import { CandidateCheckEmail } from "./candidate-check-email";

export const metadata: Metadata = {
  title: "Check Your Email",
  description: "Verify the email address on your Rolenaro candidate account.",
};

interface CandidateCheckEmailPageProps {
  searchParams: Promise<{ email?: string }>;
}

export default async function CandidateCheckEmailPage({
  searchParams,
}: CandidateCheckEmailPageProps) {
  const { data, success } = emailOtpRequestSchema.safeParse(await searchParams);

  if (!success) {
    redirect(PATHS.HOME);
  }

  return <CandidateCheckEmail email={data.email} />;
}
