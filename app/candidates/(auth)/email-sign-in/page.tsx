import type { Metadata } from "next";

import { CandidateEmailSignInForm } from "./candidate-email-sign-in-form";

export const metadata: Metadata = {
  title: "Candidate Email Sign In",
  description:
    "Sign in to your Rolenaro candidate account with an emailed code.",
};

export default function CandidateEmailSignInPage() {
  return <CandidateEmailSignInForm />;
}
