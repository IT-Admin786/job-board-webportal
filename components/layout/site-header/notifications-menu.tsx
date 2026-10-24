import { Bell, BellOff } from "lucide-react";

import {
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui";

import {
  MAX_VISIBLE_UNREAD_COUNT,
  NAV_NOTIFICATION_ICONS,
} from "@/lib/constants/site-header";
import type { NavNotification } from "@/lib/types/site-header";

interface NotificationsMenuProps {
  notifications?: NavNotification[];
  unreadCount?: number;
  onMarkAllRead?: () => void;
  onSelectNotification?: (id: string) => void;
  onViewAll?: () => void;
  onOpenSettings?: () => void;
}

export function NotificationsMenu({
  notifications = [],
  unreadCount = 0,
  onMarkAllRead,
  onSelectNotification,
  onViewAll,
  onOpenSettings,
}: NotificationsMenuProps) {
  const hasUnread = unreadCount > 0;
  const hasNotifications = notifications.length > 0;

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
            {hasUnread ? (
              <Badge
                tone="danger"
                className="absolute -right-1.5 -top-1.5 h-4.5 min-w-4.5 justify-center rounded-full px-1"
              >
                {unreadCount > MAX_VISIBLE_UNREAD_COUNT
                  ? `${MAX_VISIBLE_UNREAD_COUNT}+`
                  : unreadCount}
              </Badge>
            ) : null}
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className="w-95 p-0">
        <header className="flex items-center justify-between gap-3 p-4">
          <h2 className="text-heading-sm font-semibold text-foreground">
            Notifications
          </h2>
          {hasNotifications ? (
            <Button variant="link" size="sm" onClick={onMarkAllRead}>
              Mark all as read
            </Button>
          ) : null}
        </header>
        <DropdownMenuSeparator className="mx-0 my-0" />

        {hasNotifications ? (
          <DropdownMenuGroup className="max-h-80 overflow-y-auto">
            {notifications.map((notification) => {
              const Icon = NAV_NOTIFICATION_ICONS[notification.icon];

              return (
                <DropdownMenuItem
                  key={notification.id}
                  className="items-start gap-3 rounded-none border-b border-border px-4 py-3 last:border-b-0"
                  onSelect={() => onSelectNotification?.(notification.id)}
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-card text-primary shadow-sm">
                    <Icon />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-body-sm text-foreground">
                      {notification.message}
                      {notification.isUnread ? (
                        <span className="sr-only"> (unread)</span>
                      ) : null}
                    </span>
                    <span className="flex items-center gap-2">
                      <time className="text-caption text-muted-foreground">
                        {notification.timeLabel}
                      </time>
                      {notification.isUnread ? (
                        <span className="size-1.5 rounded-full bg-primary" />
                      ) : null}
                    </span>
                  </span>
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuGroup>
        ) : (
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
        )}

        <DropdownMenuSeparator className="mx-0 my-0" />
        <footer className="flex items-center justify-between gap-3 px-4 py-3">
          {hasNotifications ? (
            <Button variant="link" size="sm" onClick={onViewAll}>
              View all notifications
            </Button>
          ) : null}
          <Button variant="link" size="sm" onClick={onOpenSettings}>
            {hasNotifications ? "Settings" : "Notification settings"}
          </Button>
        </footer>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
