import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { PATHS } from "@/lib/constants";
import { employerSignInSchema } from "@/lib/schemas";
import { EmployerVerifyOtpForm } from "./employer-verify-otp-form";

export const metadata: Metadata = {
  title: "Verify Your Email",
  description: "Enter the code sent to your work email to sign in.",
};

interface EmployerVerifyOtpPageProps {
  searchParams: Promise<{ email?: string }>;
}

export default async function EmployerVerifyOtpPage({
  searchParams,
}: EmployerVerifyOtpPageProps) {
  const { data, success } = employerSignInSchema.safeParse(await searchParams);

  if (!success) {
    redirect(PATHS.EMPLOYER.SIGN_IN);
  }

  return <EmployerVerifyOtpForm email={data.email} />;
}
