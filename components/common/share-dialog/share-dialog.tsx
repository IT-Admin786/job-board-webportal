"use client";

import { Check, Copy, Mail, Share2 } from "lucide-react";
import type { ReactNode } from "react";

import { LinkedinIcon, WhatsappIcon } from "@/components/icons";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
} from "@/components/ui";

import { useShareLink } from "@/hooks";
import { SHARE_CHANNEL_LABELS, ShareChannel } from "@/lib/constants";
import { cn, getAbsoluteUrl, getShareChannelUrl } from "@/lib/utils";


const SHARE_CHANNEL_ICONS: Record<ShareChannel, ReactNode> = {
  [ShareChannel.WHATSAPP]: <WhatsappIcon size={20} />,
  [ShareChannel.LINKEDIN]: <LinkedinIcon size={20} />,
  [ShareChannel.EMAIL]: <Mail size={20} />,
};

interface ShareDialogProps {
  title: string;
  path: string;
  /** Element that opens the dialog; rendered via `DialogTrigger asChild`. */
  children: ReactNode;
  dialogTitle?: string;
}

export function ShareDialog({
  title,
  path,
  children,
  dialogTitle = "Share",
}: ShareDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{dialogTitle}</DialogTitle>
          <DialogDescription>{title}</DialogDescription>
        </DialogHeader>
        <ShareDialogBody title={title} path={path} />
      </DialogContent>
    </Dialog>
  );
}

interface ShareDialogBodyProps {
  title: string;
  path: string;
}

function ShareDialogBody({ title, path }: ShareDialogBodyProps) {
  const { copyLink, nativeShare, canNativeShare, isCopied } = useShareLink();
  const url = getAbsoluteUrl(path);

  return (
    <div className="flex flex-col gap-4">
      <ul className="grid grid-cols-4 gap-2">
        {Object.values(ShareChannel).map((channel) => (
          <li key={channel}>
            <a
              href={getShareChannelUrl(channel, { title, url })}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 rounded-lg p-2 text-body-sm text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="inline-flex size-control-md items-center justify-center rounded-full border border-border bg-card text-muted-foreground">
                {SHARE_CHANNEL_ICONS[channel]}
              </span>
              {SHARE_CHANNEL_LABELS[channel]}
            </a>
          </li>
        ))}
        {canNativeShare ? (
          <li>
            <button
              type="button"
              onClick={() => nativeShare({ title, url })}
              className={cn("flex flex-col items-center gap-2 rounded-lg p-2 text-body-sm text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring w-full")}
            >
              <span className="inline-flex size-control-md items-center justify-center rounded-full border border-border bg-card text-muted-foreground">
                <Share2 size={20} />
              </span>
              More
            </button>
          </li>
        ) : null}
      </ul>

      <div className="flex items-center gap-2">
        <Input
          readOnly
          value={url}
          aria-label="Share link"
          className="min-w-0 flex-1"
          onFocus={(event) => event.target.select()}
        />
        <Button
          variant="secondary"
          leadingIcon={isCopied ? <Check size={16} /> : <Copy size={16} />}
          onClick={() => copyLink(url)}
        >
          {isCopied ? "Copied" : "Copy"}
        </Button>
      </div>
    </div>
  );
}
