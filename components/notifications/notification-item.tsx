import { Check, Trash2 } from "lucide-react";
import Link from "next/link";

import { Button, Card } from "@/components/ui";

import { NOTIFICATION_TYPE_ICONS } from "@/lib/constants";
import type { ApiNotification } from "@/lib/schemas";
import {
  cn,
  formatNotificationTime,
  getNotificationLink,
  isNotificationUnread,
} from "@/lib/utils";

interface NotificationItemProps {
  notification: ApiNotification;
  isEmployer: boolean;
  isUpdating?: boolean;
  onMarkAsRead: (notificationId: string) => void;
  onDelete: (notificationId: string) => void;
}

export function NotificationItem({
  notification,
  isEmployer,
  isUpdating = false,
  onMarkAsRead,
  onDelete,
}: NotificationItemProps) {
  const { notificationId, type, title, body, createdAt } = notification;
  const Icon = NOTIFICATION_TYPE_ICONS[type];
  const isUnread = isNotificationUnread(notification);

  return (
    <Card as="li" selected={isUnread} className="flex items-start gap-4">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-primary">
        <Icon className="size-5" />
      </span>

      <article className="flex min-w-0 flex-1 flex-col gap-1">
        <h2 className="text-body-md font-semibold text-foreground">
          <Link
            href={getNotificationLink({ ...notification, isEmployer })}
            className="hover:underline"
            onClick={() => isUnread && onMarkAsRead(notificationId)}
          >
            {title}
            {isUnread && <span className="sr-only"> (unread)</span>}
          </Link>
        </h2>
        {body != null && (
          <p className="text-body-sm text-muted-foreground">{body}</p>
        )}
        <time
          dateTime={createdAt.toISOString()}
          className={cn(
            "text-caption",
            isUnread ? "font-semibold text-primary" : "text-muted-foreground",
          )}
        >
          {formatNotificationTime(createdAt)}
        </time>
      </article>

      <footer className="flex shrink-0 items-center gap-1">
        {isUnread && (
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Mark "${title}" as read`}
            disabled={isUpdating}
            onClick={() => onMarkAsRead(notificationId)}
          >
            <Check />
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`Delete "${title}"`}
          disabled={isUpdating}
          onClick={() => onDelete(notificationId)}
        >
          <Trash2 />
        </Button>
      </footer>
    </Card>
  );
}
