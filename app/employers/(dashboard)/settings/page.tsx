import { redirect } from "next/navigation";

import { PATHS } from "@/lib/constants";

/** Opens the first settings tab. */
export default function EmployerSettingsPage() {
  redirect(PATHS.EMPLOYER.NOTIFICATION_SETTINGS);
}
