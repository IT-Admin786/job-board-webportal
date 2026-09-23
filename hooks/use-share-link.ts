"use client";

import { useState } from "react";

import { COPIED_FEEDBACK_DURATION_MS } from "@/lib/constants";

export function useShareLink() {
  const [isCopied, setIsCopied] = useState(false);

  const share = async (title: string, path: string) => {
    const url = new URL(path, window.location.origin).href;

    if (navigator.share) return navigator.share({ title, url }).catch(() => {});

    await navigator.clipboard.writeText(url);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), COPIED_FEEDBACK_DURATION_MS);
  };

  return { share, isCopied };
}
