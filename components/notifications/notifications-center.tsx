"use client";

import { Settings } from "lucide-react";
import { useState } from "react";

import { ConfirmModal } from "@/components/common";
import {
  Button,
  Card,
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui";

import {
  DEFAULT_PAGE_LIMIT,
  NOTIFICATION_READ_FILTER_TABS,
} from "@/lib/constants";
import {
  NotificationAudienceEnum,
  NotificationReadFilterEnum,
} from "@/lib/types";
import { getNotificationSettingsLink, pluralize } from "@/lib/utils";
import {
  useNotificationActions,
  useNotificationAudience,
  useNotifications,
  useUnreadNotificationCount,
} from "@/hooks";
import { NotificationItem } from "./notification-item";

function isReadFilter(value: string): value is NotificationReadFilterEnum {
  return NOTIFICATION_READ_FILTER_TABS.some((tab) => tab.value === value);
}

/** The notifications page body, shared by the candidate and employer dashboards. */
export function NotificationsCenter() {
  const audience = useNotificationAudience();
  const isEmployer = audience === NotificationAudienceEnum.EMPLOYER;
  const [read, setRead] = useState(NotificationReadFilterEnum.ALL);
  const [page, setPage] = useState(1);
  const [pendingDeleteId, setPendingDeleteId] = useState<string>();
  const { notifications, total, isLoading, isError } = useNotifications({
    page,
    read,
  });
  const unreadCount = useUnreadNotificationCount();
  const { markAsRead, markAllAsRead, remove } = useNotificationActions();

  const changeFilter = (value: string) => {
    if (!isReadFilter(value)) {
      return;
    }

    setRead(value);
    setPage(1);
  };

  const confirmDelete = () => {
    if (pendingDeleteId === undefined) {
      return;
    }

    remove.mutate(pendingDeleteId, {
      onSuccess: () => {
        setPendingDeleteId(undefined);
        if (notifications.length === 1 && page > 1) {
          setPage((current) => current - 1);
        }
      },
    });
  };

  const totalPages = Math.ceil(total / DEFAULT_PAGE_LIMIT);
  const firstShown = (page - 1) * DEFAULT_PAGE_LIMIT + 1;
  const lastShown = firstShown + notifications.length - 1;

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-body-sm text-muted-foreground">
          {pluralize({
            length: unreadCount,
            singular: "unread notification",
            plural: "unread notifications",
            empty: "You're all caught up",
            showCount: true,
          })}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            size="sm"
            disabled={unreadCount === 0}
            loading={markAllAsRead.isPending}
            onClick={() => markAllAsRead.mutate()}
          >
            Mark all as read
          </Button>
          <Button
            variant="ghost"
            size="sm"
            href={getNotificationSettingsLink(isEmployer)}
          >
            <Settings className="size-4" />
            Settings
          </Button>
        </div>
      </header>

      <Tabs value={read} onValueChange={changeFilter}>
        <TabsList aria-label="Filter notifications">
          {NOTIFICATION_READ_FILTER_TABS.map(({ value, label }) => (
            <TabsTrigger key={value} value={value}>
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={read} className="flex flex-col gap-3 pt-4">
          {isLoading &&
            Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-24 w-full rounded-xl" />
            ))}

          {!isLoading && isError && (
            <Card as="div" role="alert" align="center">
              <p className="text-body-md text-foreground">
                Your notifications couldn&apos;t be loaded.
              </p>
              <p className="text-body-sm text-muted-foreground">
                Refresh the page to try again.
              </p>
            </Card>
          )}

          {!isLoading && !isError && notifications.length === 0 && (
            <Card as="div" align="center" className="gap-2 py-10">
              <p className="text-body-md font-semibold text-foreground">
                {read === NotificationReadFilterEnum.UNREAD
                  ? "No unread notifications"
                  : "No notifications yet"}
              </p>
              <p className="text-body-sm text-muted-foreground">
                We&apos;ll let you know when there&apos;s an update on your
                applications.
              </p>
            </Card>
          )}

          {!isLoading && notifications.length > 0 && (
            <ul className="flex flex-col gap-3">
              {notifications.map((notification) => (
                <NotificationItem
                  key={notification.notificationId}
                  notification={notification}
                  isEmployer={isEmployer}
                  isUpdating={
                    markAsRead.isPending &&
                    markAsRead.variables.notificationId ===
                      notification.notificationId
                  }
                  onMarkAsRead={(notificationId) =>
                    markAsRead.mutate({ notificationId, audience })
                  }
                  onDelete={setPendingDeleteId}
                />
              ))}
            </ul>
          )}

          {!isLoading && totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="flex flex-wrap items-center justify-between gap-3 pt-2"
            >
              <p className="text-body-sm text-muted-foreground">
                Showing {firstShown}–{lastShown} of {total} notifications
              </p>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  className="bg-card text-foreground"
                  disabled={page <= 1}
                  onClick={() => setPage((current) => current - 1)}
                >
                  Previous
                </Button>
                <Button
                  variant="ghost"
                  className="bg-card text-foreground"
                  disabled={page >= totalPages}
                  onClick={() => setPage((current) => current + 1)}
                >
                  Next
                </Button>
              </div>
            </nav>
          )}
        </TabsContent>
      </Tabs>

      <ConfirmModal
        isOpen={pendingDeleteId !== undefined}
        onClose={() => setPendingDeleteId(undefined)}
        variant="destructive"
        title="Delete notification?"
        description="This notification will be removed from your inbox."
        confirmLabel="Delete"
        isLoading={remove.isPending}
        onConfirm={confirmDelete}
      />
    </>
  );
}
