"use client";

import { Copy, CopyCheck } from "lucide-react";
import { toast } from "sonner";

import { Button, type ButtonAsButtonProps } from "@/components/ui";

import { getAbsoluteUrl } from "@/lib/utils";
import { useShareLink } from "@/hooks";

interface CopyButtonProps extends Omit<
  ButtonAsButtonProps,
  "onClick" | "children" | "leadingIcon"
> {
  /** Text to copy. A path starting with "/" is copied as an absolute URL. */
  value: string;
  label?: string;
  copiedLabel?: string;
  iconSize?: number;
}

export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  iconSize = 16,
  ...buttonProps
}: CopyButtonProps) {
  const { copyLink, isCopied } = useShareLink();

  const copy = async () => {
    try {
      await copyLink(value.startsWith("/") ? getAbsoluteUrl(value) : value);
    } catch {
      toast.error("Couldn't copy. Please copy it manually.");
    }
  };

  return (
    <Button
      {...buttonProps}
      onClick={copy}
      leadingIcon={
        isCopied ? (
          <CopyCheck size={iconSize} aria-hidden="true" />
        ) : (
          <Copy size={iconSize} aria-hidden="true" />
        )
      }
    >
      {isCopied ? copiedLabel : label}
    </Button>
  );
}
