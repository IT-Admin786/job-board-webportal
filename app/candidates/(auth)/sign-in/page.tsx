import type { Metadata } from "next";

import { CandidateSignInForm } from "./candidate-sign-in-form";

export const metadata: Metadata = {
  title: "Candidate Sign In",
  description: "Sign in to your Rolenaro candidate account.",
};

interface CandidateSignInPageProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function CandidateSignInPage({
  searchParams,
}: CandidateSignInPageProps) {
  const { error } = await searchParams;

  return <CandidateSignInForm oauthError={error} />;
}
