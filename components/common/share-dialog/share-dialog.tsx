"use client";

import { ChevronLeft, ChevronRight, Mail, Share2 } from "lucide-react";
import type { ReactNode } from "react";

import {
  FacebookIcon,
  LinkedinIcon,
  WhatsappIcon,
  XLogoIcon,
} from "@/components/icons";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui";

import { useHorizontalScroll, useShareLink } from "@/hooks";
import { SHARE_CHANNEL_LABELS, ShareChannel } from "@/lib/constants";
import { cn, getAbsoluteUrl, getShareChannelUrl } from "@/lib/utils";

const SHARE_CHANNEL_APPEARANCE: Record<ShareChannel, { icon: ReactNode; className: string }> = {
  [ShareChannel.WHATSAPP]: {
    icon: <WhatsappIcon size={32} color="currentColor" />,
    className: "bg-brand-whatsapp",
  },
  [ShareChannel.FACEBOOK]: {
    icon: <FacebookIcon size={32} />,
    className: "bg-brand-facebook",
  },
  [ShareChannel.X]: { icon: <XLogoIcon size={28} />, className: "bg-brand-x" },
  [ShareChannel.LINKEDIN]: {
    icon: <LinkedinIcon size={28} color="currentColor" />,
    className: "bg-brand-linkedin",
  },
  [ShareChannel.EMAIL]: { icon: <Mail size={28} />, className: "bg-gray-500" },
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
      <DialogContent className="max-w-lg gap-6">
        <DialogHeader>
          <DialogTitle>{dialogTitle}</DialogTitle>
          <DialogDescription className="sr-only">{title}</DialogDescription>
        </DialogHeader>
        <ShareDialogBody title={title} path={path} />
      </DialogContent>
    </Dialog>
  );
}

function ShareDialogBody({ title, path }: Pick<ShareDialogProps, "title" | "path">) {
  const { copyLink, nativeShare, canNativeShare, isCopied } = useShareLink();
  const { ref, canScrollPrev, canScrollNext, scrollByPage } =
    useHorizontalScroll<HTMLUListElement>();
  const url = getAbsoluteUrl(path);

  return (
    <div className="flex flex-col gap-6">
      <div className="relative">
        <ul ref={ref} className="scrollbar-hidden flex gap-2 overflow-x-auto">
          {Object.values(ShareChannel).map((channel) => (
            <ShareOption
              key={channel}
              label={SHARE_CHANNEL_LABELS[channel]}
              href={getShareChannelUrl(channel, { title, url })}
              {...SHARE_CHANNEL_APPEARANCE[channel]}
            />
          ))}
          {canNativeShare ? (
            <ShareOption
              label="More"
              icon={<Share2 size={28} />}
              className="bg-secondary text-foreground"
              onClick={() => nativeShare({ title, url })}
            />
          ) : null}
        </ul>
        {canScrollPrev ? (
          <ScrollArrow direction="prev" onClick={() => scrollByPage(-1)} />
        ) : null}
        {canScrollNext ? (
          <ScrollArrow direction="next" onClick={() => scrollByPage(1)} />
        ) : null}
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-border p-2 pl-4">
        <input
          readOnly
          value={url}
          aria-label="Share link"
          className="min-w-0 flex-1 truncate bg-transparent text-body-md text-foreground outline-none"
          onFocus={(event) => event.target.select()}
        />
        <Button
          variant="ghost"
          className="rounded-full text-foreground"
          onClick={() => copyLink(url)}
        >
          {isCopied ? "Copied" : "Copy"}
        </Button>
      </div>
    </div>
  );
}

interface ShareOptionProps {
  label: string;
  icon: ReactNode;
  className: string;
  href?: string;
  onClick?: () => void;
}

function ShareOption({ label, icon, className, href, onClick }: ShareOptionProps) {
  const optionClassName =
    "group flex w-20 flex-col items-center gap-2 rounded-lg py-1 text-body-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  const content = (
    <>
      <span
        className={cn(
          "inline-flex size-16 items-center justify-center rounded-full text-white transition-opacity group-hover:opacity-90",
          className,
        )}
      >
        {icon}
      </span>
      <span className="w-full truncate text-center">{label}</span>
    </>
  );

  return (
    <li className="shrink-0">
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={optionClassName}>
          {content}
        </a>
      ) : (
        <button type="button" onClick={onClick} className={optionClassName}>
          {content}
        </button>
      )}
    </li>
  );
}

interface ScrollArrowProps {
  direction: "prev" | "next";
  onClick: () => void;
}

function ScrollArrow({ direction, onClick }: ScrollArrowProps) {
  const isNext = direction === "next";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isNext ? "Scroll share options right" : "Scroll share options left"}
      className={cn(
        "absolute top-9 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-card text-foreground shadow-md transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isNext ? "-right-2" : "-left-2",
      )}
    >
      {isNext ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
    </button>
  );
}
