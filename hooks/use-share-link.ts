"use client";

import { useEffect, useRef, useState } from "react";

import { COPIED_FEEDBACK_DURATION_MS } from "@/lib/constants";
import type { ShareTarget } from "@/lib/types";

export function useShareLink() {
  const [isCopied, setIsCopied] = useState(false);
  const copiedTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const canNativeShare =
    typeof navigator !== "undefined" && Boolean(navigator.share);

  useEffect(() => () => clearTimeout(copiedTimeoutRef.current), []);

  const copyLink = async (url: string) => {
    await navigator.clipboard.writeText(url);
    setIsCopied(true);
    clearTimeout(copiedTimeoutRef.current);
    copiedTimeoutRef.current = setTimeout(
      () => setIsCopied(false),
      COPIED_FEEDBACK_DURATION_MS,
    );
  };

  const nativeShare = (target: ShareTarget) =>
    navigator.share(target).catch(() => {});

  return { copyLink, nativeShare, canNativeShare, isCopied };
}
