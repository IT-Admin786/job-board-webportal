import type { Metadata } from "next";

import { NotificationsCenter } from "@/components/notifications";

export const metadata: Metadata = {
  title: "Notifications",
  description: "Updates on your job applications.",
};

export default function CandidateNotificationsPage() {
  return <NotificationsCenter />;
}
