import type { Metadata } from "next";

import { NotificationSettings } from "@/components/notifications";

export const metadata: Metadata = {
  title: "Notification Settings",
  description: "Choose how notifications reach you and manage your inbox.",
};

export default function EmployerNotificationSettingsPage() {
  return <NotificationSettings />;
}
