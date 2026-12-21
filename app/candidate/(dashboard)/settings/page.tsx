import { redirect } from "next/navigation";

import { PATHS } from "@/lib/constants";

/** Opens the first settings tab. */
export default function CandidateSettingsPage() {
  redirect(PATHS.CANDIDATE.NOTIFICATION_SETTINGS);
}
