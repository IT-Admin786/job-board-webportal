"use client";

import { BellRing } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Button, Card } from "@/components/ui";

import {
  DESKTOP_NOTIFICATION_BANNER_DISMISSED_AT_STORAGE_KEY,
  DESKTOP_NOTIFICATION_BANNER_SNOOZE_MS,
  PATHS,
} from "@/lib/constants";
import { DesktopNotificationStatusEnum } from "@/lib/types";
import { useAuth, useDesktopNotifications } from "@/hooks";

const NOTIFICATIONS_PAGES: string[] = [
  PATHS.CANDIDATE.NOTIFICATIONS,
  PATHS.EMPLOYER.NOTIFICATIONS,
  PATHS.CANDIDATE.NOTIFICATION_SETTINGS,
  PATHS.EMPLOYER.NOTIFICATION_SETTINGS,
];

function isSnoozed(): boolean {
  const dismissedAt = Number(
    localStorage.getItem(DESKTOP_NOTIFICATION_BANNER_DISMISSED_AT_STORAGE_KEY),
  );

  return Date.now() - dismissedAt < DESKTOP_NOTIFICATION_BANNER_SNOOZE_MS;
}

/**
 * Bottom banner asking a signed-in user who hasn't decided yet to turn on
 * desktop alerts. Browsers only allow the permission prompt after a click,
 * so this gives them one; "Not now" hides it for a week.
 */
export function DesktopNotificationPromptBanner() {
  const pathname = usePathname();
  const contact = useAuth({ key: "contact" });
  const { status, isPending, enable } = useDesktopNotifications();
  const [isDismissed, setIsDismissed] = useState(false);

  // status is null while rendering on the server, so localStorage is only
  // read below on the client.
  if (
    contact == null ||
    status !== DesktopNotificationStatusEnum.PROMPT ||
    isDismissed ||
    NOTIFICATIONS_PAGES.includes(pathname) ||
    isSnoozed()
  ) {
    return null;
  }

  const dismiss = () => {
    localStorage.setItem(
      DESKTOP_NOTIFICATION_BANNER_DISMISSED_AT_STORAGE_KEY,
      String(Date.now()),
    );
    setIsDismissed(true);
  };

  return (
    <Card
      as="aside"
      tone="primary"
      edge="rounded-flush-lg"
      aria-labelledby="desktop-notification-banner-title"
      className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-2xl flex-wrap items-center gap-4 shadow-xl ring-1 ring-primary-foreground/10 animate-in fade-in-0 slide-in-from-bottom-4"
    >
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15 text-primary-foreground">
        <BellRing className="size-5" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h2
          id="desktop-notification-banner-title"
          className="text-body-md font-semibold text-primary-foreground"
        >
          Don&apos;t miss an update
        </h2>
        <p className="text-body-sm text-primary-foreground/80">
          Turn on desktop alerts to hear about your applications right away,
          even while you&apos;re working in another tab.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="transparent"
          size="sm"
          className="text-primary-foreground hover:bg-primary-foreground/10"
          onClick={dismiss}
        >
          Not now
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="border-transparent"
          loading={isPending}
          onClick={() => void enable()}
        >
          Turn on
        </Button>
      </div>
    </Card>
  );
}
