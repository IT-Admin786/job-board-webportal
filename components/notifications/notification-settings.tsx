"use client";

import {
  BellRing,
  CheckCheck,
  Inbox,
  MessageSquare,
  Trash2,
} from "lucide-react";
import { useState } from "react";

import { ConfirmModal } from "@/components/common";
import { Button, Card, Label, Switch } from "@/components/ui";

import { DESKTOP_NOTIFICATION_STATUS_DESCRIPTIONS } from "@/lib/constants";
import {
  DesktopNotificationStatusEnum,
  NotificationAudienceEnum,
  NotificationReadFilterEnum,
} from "@/lib/types";
import { getNotificationsPageLink, pluralize } from "@/lib/utils";
import {
  useDesktopNotifications,
  useNotificationActions,
  useNotificationAudience,
  useNotifications,
  useNotificationToasts,
} from "@/hooks";

/** A list can be cleared once it has loaded without an error and isn't empty. */
function hasNotificationsToDelete({
  isLoading,
  isError,
  total,
}: ReturnType<typeof useNotifications>): boolean {
  return !isLoading && !isError && total > 0;
}

/** The notification settings page body, shared by the candidate and employer dashboards. */
export function NotificationSettings() {
  const isEmployer =
    useNotificationAudience() === NotificationAudienceEnum.EMPLOYER;
  const desktop = useDesktopNotifications();
  const toasts = useNotificationToasts();
  const all = useNotifications({ limit: 1 });
  const read = useNotifications({
    limit: 1,
    read: NotificationReadFilterEnum.READ,
  });
  const { clearAll, clearRead } = useNotificationActions();
  const [clearScope, setClearScope] = useState<"all" | "read">("all");
  const [isClearOpen, setIsClearOpen] = useState(false);
  const clear = clearScope === "read" ? clearRead : clearAll;
  const clearCount = clearScope === "read" ? read.total : all.total;

  const canToggleDesktop =
    desktop.status !== null &&
    desktop.status !== DesktopNotificationStatusEnum.UNSUPPORTED &&
    desktop.status !== DesktopNotificationStatusEnum.DENIED &&
    !desktop.isPending;

  const changeDesktop = (enabled: boolean) => {
    if (enabled) {
      void desktop.enable();
    } else {
      desktop.disable();
    }
  };

  const openClear = (scope: "all" | "read") => {
    setClearScope(scope);
    setIsClearOpen(true);
  };

  const confirmClear = () => {
    clear.mutate(undefined, {
      onSuccess: () => setIsClearOpen(false),
    });
  };

  return (
    <>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <hgroup className="flex flex-col gap-1">
          <h2 className="text-heading-sm font-semibold text-foreground">
            Notifications
          </h2>
          <p className="text-body-sm text-muted-foreground">
            Choose how new notifications reach you and manage your inbox.
          </p>
        </hgroup>
        <Button
          variant="ghost"
          size="sm"
          href={getNotificationsPageLink(isEmployer)}
        >
          <Inbox className="size-4" />
          View notifications
        </Button>
      </header>

      <Card
        as="section"
        aria-labelledby="live-alerts-title"
        className="flex flex-col gap-4"
      >
        <hgroup className="flex flex-col gap-1">
          <h3
            id="live-alerts-title"
            className="text-body-md font-semibold text-foreground"
          >
            Live alerts
          </h3>
          <p className="text-body-sm text-muted-foreground">
            These apply while Rolenaro is open in this browser. Every
            notification still goes to your inbox.
          </p>
        </hgroup>

        <ul className="flex flex-col divide-y divide-border">
          <li className="flex items-center gap-4 py-4 first:pt-0">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-primary">
              <MessageSquare className="size-5" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <Label htmlFor="notification-toasts-switch">
                Pop-up messages
              </Label>
              <p
                id="notification-toasts-description"
                className="text-body-sm text-muted-foreground"
              >
                Show a message on screen when something new arrives while
                you&apos;re on the site.
              </p>
            </div>
            <Switch
              id="notification-toasts-switch"
              aria-describedby="notification-toasts-description"
              checked={toasts.isEnabled === true}
              disabled={toasts.isEnabled === null}
              onCheckedChange={toasts.setEnabled}
            />
          </li>

          <li className="flex items-center gap-4 py-4 last:pb-0">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-primary">
              <BellRing className="size-5" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <Label htmlFor="desktop-notifications-switch">
                Desktop alerts
              </Label>
              <p
                id="desktop-notifications-description"
                className="text-body-sm text-muted-foreground"
              >
                {desktop.status === null
                  ? "Checking this browser…"
                  : DESKTOP_NOTIFICATION_STATUS_DESCRIPTIONS[desktop.status]}
              </p>
            </div>
            <Switch
              id="desktop-notifications-switch"
              aria-describedby="desktop-notifications-description"
              checked={desktop.status === DesktopNotificationStatusEnum.ENABLED}
              disabled={!canToggleDesktop}
              onCheckedChange={changeDesktop}
            />
          </li>
        </ul>
      </Card>

      <Card
        as="section"
        aria-labelledby="inbox-settings-title"
        className="flex flex-col gap-4"
      >
        <hgroup className="flex flex-col gap-1">
          <h3
            id="inbox-settings-title"
            className="text-body-md font-semibold text-foreground"
          >
            Inbox
          </h3>
          <p className="text-body-sm text-muted-foreground">
            Deleted notifications can&apos;t be recovered.
          </p>
        </hgroup>

        {(all.isError || read.isError) && (
          <p role="alert" className="text-body-sm text-destructive">
            Your notifications couldn&apos;t be loaded, so they can&apos;t be
            deleted right now. Refresh the page to try again.
          </p>
        )}

        <ul className="flex flex-col divide-y divide-border">
          <li className="flex flex-wrap items-center gap-4 py-4 first:pt-0">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-primary">
              <CheckCheck className="size-5" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <h4 className="text-body-sm font-medium text-foreground">
                Delete read notifications
              </h4>
              <p className="text-body-sm text-muted-foreground">
                Tidy up your inbox and keep only what you haven&apos;t read yet.
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              disabled={!hasNotificationsToDelete(read)}
              onClick={() => openClear("read")}
            >
              Delete read
            </Button>
          </li>

          <li className="flex flex-wrap items-center gap-4 py-4 last:pb-0">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-destructive-subtle text-destructive">
              <Trash2 className="size-5" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <h4 className="text-body-sm font-medium text-foreground">
                Clear all notifications
              </h4>
              <p className="text-body-sm text-muted-foreground">
                Delete every notification in your inbox, read or unread.
              </p>
            </div>
            <Button
              variant="danger-outline"
              size="sm"
              disabled={!hasNotificationsToDelete(all)}
              onClick={() => openClear("all")}
            >
              Clear all
            </Button>
          </li>
        </ul>
      </Card>

      <ConfirmModal
        isOpen={isClearOpen}
        onClose={() => setIsClearOpen(false)}
        variant="destructive"
        title={
          clearScope === "read"
            ? "Delete read notifications?"
            : "Clear all notifications?"
        }
        description={`${pluralize({
          length: clearCount,
          singular:
            clearScope === "read" ? "read notification" : "notification",
          plural:
            clearScope === "read" ? "read notifications" : "notifications",
          empty: "Nothing",
          showCount: true,
        })} will be permanently deleted from your inbox.`}
        confirmLabel={clearScope === "read" ? "Delete read" : "Clear all"}
        isLoading={clear.isPending}
        onConfirm={confirmClear}
      />
    </>
  );
}
