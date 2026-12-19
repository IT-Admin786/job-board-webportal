import type { Metadata } from "next";

import { NotificationsCenter } from "@/components/notifications";

export const metadata: Metadata = {
  title: "Notifications",
  description: "New applications and updates on your jobs.",
};

export default function EmployerNotificationsPage() {
  return (
    <div className="flex flex-col gap-6 p-4 md:p-8">
      <NotificationsCenter />
    </div>
  );
}
