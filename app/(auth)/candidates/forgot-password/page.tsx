import type { Metadata } from "next";

import { candidateForgotPasswordSchema } from "@/lib/schemas";
import { ForgotPassword } from "./forgot-password";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Reset the password for your Rolenaro candidate account.",
};

interface ForgotPasswordPageProps {
  searchParams: Promise<{ email?: string }>;
}

export default async function ForgotPasswordPage({
  searchParams,
}: ForgotPasswordPageProps) {
  const { data } = candidateForgotPasswordSchema.safeParse(await searchParams);

  return <ForgotPassword defaultEmail={data?.email ?? ""} />;
}
