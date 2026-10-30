import type { Metadata } from "next";

import { EmployerSignInForm } from "./employer-sign-in-form";

export const metadata: Metadata = {
  title: "Employer Sign In",
  description: "Sign in to your Rolenaro employer account.",
};

export default function EmployerSignInPage() {
  return <EmployerSignInForm />;
}
