"use client";

import { Bell, BellOff, TriangleAlert } from "lucide-react";
import { useRouter } from "next/navigation";

import {
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Skeleton,
} from "@/components/ui";

import {
  MAX_VISIBLE_UNREAD_COUNT,
  NOTIFICATION_TYPE_ICONS,
  NOTIFICATIONS_MENU_LIMIT,
} from "@/lib/constants";
import type { ApiNotification } from "@/lib/schemas";
import {
  DesktopNotificationStatusEnum,
  NotificationAudienceEnum,
} from "@/lib/types";
import {
  formatNotificationTime,
  getNotificationLink,
  getNotificationSettingsLink,
  getNotificationsPageLink,
  isNotificationUnread,
} from "@/lib/utils";
import {
  useDesktopNotifications,
  useNotificationActions,
  useNotificationAudience,
  useNotifications,
  useUnreadNotificationCount,
} from "@/hooks";

interface NotificationsMenuStatusProps {
  isLoading: boolean;
  isError: boolean;
}

/** Shown in place of the list: placeholder rows while loading, the load error, or the empty state. */
function NotificationsMenuStatus({
  isLoading,
  isError,
}: NotificationsMenuStatusProps) {
  if (isLoading) {
    return (
      <section
        aria-busy="true"
        aria-label="Loading notifications"
        className="flex flex-col gap-2 p-4"
      >
        {Array.from({ length: 3 }, (_, index) => (
          <Skeleton key={index} className="h-14 w-full rounded-lg" />
        ))}
      </section>
    );
  }

  if (isError) {
    return (
      <section
        role="alert"
        className="flex flex-col items-center gap-2 px-4 py-8 text-center"
      >
        <TriangleAlert className="size-6 text-destructive" />
        <h3 className="text-body-md font-semibold text-foreground">
          Notifications couldn&apos;t be loaded
        </h3>
        <p className="text-body-sm text-muted-foreground">
          Refresh the page to try again.
        </p>
      </section>
    );
  }

  return (
    <section className="flex flex-col items-center gap-2 px-4 py-8 text-center">
      <BellOff className="size-6 text-muted-foreground" />
      <h3 className="text-body-md font-semibold text-foreground">
        No new notifications
      </h3>
      <p className="text-body-sm text-muted-foreground">
        You&apos;re all caught up! We&apos;ll notify you when there&apos;s
        something new.
      </p>
    </section>
  );
}

/** Bell with the unread badge and the newest notifications, for a signed-in account. */
export function NotificationsMenu() {
  const router = useRouter();
  const audience = useNotificationAudience();
  const isEmployer = audience === NotificationAudienceEnum.EMPLOYER;
  const unreadCount = useUnreadNotificationCount();
  const { notifications, isLoading, isError } = useNotifications({
    limit: NOTIFICATIONS_MENU_LIMIT,
  });
  const { markAsRead, markAllAsRead } = useNotificationActions();
  const desktopNotifications = useDesktopNotifications();

  const hasUnread = unreadCount > 0;
  const hasNotifications = notifications.length > 0;
  const notificationsPageLink = getNotificationsPageLink(isEmployer);

  const openNotification = (notification: ApiNotification) => {
    if (isNotificationUnread(notification)) {
      markAsRead.mutate({
        notificationId: notification.notificationId,
        audience,
      });
    }

    router.push(getNotificationLink({ ...notification, isEmployer }));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={
            hasUnread ? `Notifications, ${unreadCount} unread` : "Notifications"
          }
          className="data-[state=open]:bg-secondary data-[state=open]:text-foreground"
        >
          <span className="relative inline-flex">
            <Bell />
            {hasUnread && (
              <Badge
                tone="danger"
                className="absolute -right-1.5 -top-1.5 h-4.5 min-w-4.5 justify-center rounded-full px-1"
              >
                {unreadCount > MAX_VISIBLE_UNREAD_COUNT
                  ? `${MAX_VISIBLE_UNREAD_COUNT}+`
                  : unreadCount}
              </Badge>
            )}
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className="w-95 p-0">
        <header className="flex items-center justify-between gap-3 p-4">
          <h2 className="text-heading-sm font-semibold text-foreground">
            Notifications
          </h2>
          {hasUnread && (
            <Button
              variant="link"
              size="sm"
              disabled={markAllAsRead.isPending}
              onClick={() => markAllAsRead.mutate()}
            >
              Mark all as read
            </Button>
          )}
        </header>
        <DropdownMenuSeparator className="mx-0 my-0" />

        {desktopNotifications.status ===
          DesktopNotificationStatusEnum.PROMPT && (
          <>
            <div className="flex items-center justify-between gap-3 bg-primary-subtle px-4 py-3">
              <p className="text-body-sm text-foreground">
                Get desktop alerts while you work in other tabs.
              </p>
              <Button
                size="sm"
                loading={desktopNotifications.isPending}
                onClick={() => void desktopNotifications.enable()}
              >
                Turn on
              </Button>
            </div>
            <DropdownMenuSeparator className="mx-0 my-0" />
          </>
        )}

        {hasNotifications ? (
          <DropdownMenuGroup className="max-h-80 overflow-y-auto">
            {notifications.map((notification) => {
              const Icon = NOTIFICATION_TYPE_ICONS[notification.type];
              const isUnread = isNotificationUnread(notification);

              return (
                <DropdownMenuItem
                  key={notification.notificationId}
                  className="items-start gap-3 rounded-none border-b border-border px-4 py-3 last:border-b-0"
                  onSelect={() => openNotification(notification)}
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-card text-primary shadow-sm">
                    <Icon />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-body-sm font-semibold text-foreground">
                      {notification.title}
                      {isUnread && <span className="sr-only"> (unread)</span>}
                    </span>
                    {notification.body != null && (
                      <span className="line-clamp-2 text-body-sm text-muted-foreground">
                        {notification.body}
                      </span>
                    )}
                    <span className="flex items-center gap-2">
                      <time
                        dateTime={notification.createdAt.toISOString()}
                        className="text-caption text-muted-foreground"
                      >
                        {formatNotificationTime(notification.createdAt)}
                      </time>
                      {isUnread && (
                        <span className="size-1.5 rounded-full bg-primary" />
                      )}
                    </span>
                  </span>
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuGroup>
        ) : (
          <NotificationsMenuStatus isLoading={isLoading} isError={isError} />
        )}

        <DropdownMenuSeparator className="mx-0 my-0" />
        <footer className="flex items-center justify-between gap-3 px-4 py-3">
          {hasNotifications && (
            <Button variant="link" size="sm" href={notificationsPageLink}>
              View all notifications
            </Button>
          )}
          <Button
            variant="link"
            size="sm"
            href={getNotificationSettingsLink(isEmployer)}
          >
            {hasNotifications ? "Settings" : "Notification settings"}
          </Button>
        </footer>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
