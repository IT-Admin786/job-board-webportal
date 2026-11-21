import { redirect } from "next/navigation";

import { PATHS } from "@/lib/constants";

interface OAuthCallbackPageProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function OAuthCallbackPage({
  searchParams,
}: OAuthCallbackPageProps) {
  const { error } = await searchParams;

  if (error) {
    redirect(`${PATHS.CANDIDATE.SIGN_IN}?${new URLSearchParams({ error })}`);
  }

  redirect(PATHS.HOME);
}
