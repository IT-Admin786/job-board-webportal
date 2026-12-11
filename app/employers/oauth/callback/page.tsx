import type { Metadata } from "next";

import { EmployerOAuthSuccess } from "./employer-oauth-success";

export const metadata: Metadata = {
  title: "Signed In",
  description: "You have been signed in to your Rolenaro employer account.",
};

export default function EmployerOAuthCallbackPage() {
  return <EmployerOAuthSuccess />;
}
