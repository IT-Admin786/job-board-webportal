import type { Metadata } from "next";

import { EmployerSignUpForm } from "./employer-sign-up-form";

export const metadata: Metadata = {
  title: "Employer Sign Up",
  description: "Create your Rolenaro employer account and start hiring.",
};

export default function EmployerSignUpPage() {
  return <EmployerSignUpForm />;
}
