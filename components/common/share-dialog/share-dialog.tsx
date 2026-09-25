"use client";

import { Mail, Share2 } from "lucide-react";
import type { ReactElement, ReactNode } from "react";

import { CommonCarousel } from "@/components/common/common-carousel";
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

import { SHARE_CHANNEL_LABELS } from "@/lib/constants";
import { ShareChannel } from "@/lib/types";
import { cn, getAbsoluteUrl, getShareChannelUrl } from "@/lib/utils";
import { useShareLink } from "@/hooks";

const SHARE_CHANNEL_APPEARANCE: Record<
  ShareChannel,
  { icon: ReactNode; className: string }
> = {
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
  /** Element that opens the dialog; passed to `DialogTrigger` as its `render` element. */
  children: ReactElement;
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
      <DialogTrigger render={children} />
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

function ShareDialogBody({
  title,
  path,
}: Pick<ShareDialogProps, "title" | "path">) {
  const { copyLink, nativeShare, canNativeShare, isCopied } = useShareLink();
  const url = getAbsoluteUrl(path);
  const shareOptions: ShareOptionProps[] = Object.values(ShareChannel).map(
    (channel) => ({
      label: SHARE_CHANNEL_LABELS[channel],
      href: getShareChannelUrl(channel, { title, url }),
      ...SHARE_CHANNEL_APPEARANCE[channel],
    }),
  );

  if (canNativeShare) {
    shareOptions.push({
      label: "More",
      icon: <Share2 size={28} />,
      className: "bg-secondary text-foreground",
      onClick: () => nativeShare({ title, url }),
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <CommonCarousel
        items={shareOptions.map((option) => (
          <ShareOption key={option.label} {...option} />
        ))}
        carouselProps={{ opts: { align: "start", dragFree: true } }}
        itemClassName="basis-auto pl-2"
      />

      <div className="flex items-center gap-2 rounded-xl border border-border p-1 px-2">
        <div
          role="textbox"
          tabIndex={0}
          aria-readonly="true"
          aria-label="Share link"
          className="min-w-0 px-2 flex-1 bg-transparent text-body-lg text-foreground outline-none border-0 select-all whitespace-nowrap overflow-x-scroll no-scrollbar"
        >
          {url}
        </div>
        <Button
          variant="ghost"
          size="md"
          className="text-foreground"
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

function ShareOption({
  label,
  icon,
  className,
  href,
  onClick,
}: ShareOptionProps) {
  const optionClassName =
    "group h-auto w-20 flex-col px-0 py-1 text-body-sm font-normal whitespace-normal";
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

  return href ? (
    <Button asChild variant="transparent" className={optionClassName}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    </Button>
  ) : (
    <Button variant="transparent" className={optionClassName} onClick={onClick}>
      {content}
    </Button>
  );
}
