import type { Metadata } from "next";

import { CandidateSignUpForm } from "./candidate-sign-up-form";

export const metadata: Metadata = {
  title: "Candidate Sign Up",
  description: "Create your Rolenaro candidate account.",
};

export default function CandidateSignUpPage() {
  return <CandidateSignUpForm />;
}
