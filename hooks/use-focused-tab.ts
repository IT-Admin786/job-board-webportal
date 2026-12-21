"use client";

import { useCallback, useEffect, useRef } from "react";

import { NOTIFICATION_TABS_CHANNEL_NAME } from "@/lib/constants";
import { tabFocusMessageSchema, type TabFocusMessage } from "@/lib/schemas";
import { FocusedTabEnum, TabFocusMessageEnum } from "@/lib/types";

function isTabFocused(): boolean {
  return document.visibilityState === "visible" && document.hasFocus();
}

/**
 * Returns a function telling which open tab of the site has focus: this one,
 * another one or none. Tabs announce focus changes as they happen, and a new
 * tab asks which one is focused, so the answer is ready before anything needs
 * it.
 */
export function useFocusedTab() {
  const otherFocusedTabIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!("BroadcastChannel" in window)) {
      return;
    }

    const tabId = Math.random().toString(36).slice(2);
    const channel = new BroadcastChannel(NOTIFICATION_TABS_CHANNEL_NAME);

    const send = (type: TabFocusMessageEnum) =>
      channel.postMessage({ type, tabId } satisfies TabFocusMessage);
    const announce = () =>
      send(
        isTabFocused()
          ? TabFocusMessageEnum.FOCUSED
          : TabFocusMessageEnum.BLURRED,
      );
    const announceBlurred = () => send(TabFocusMessageEnum.BLURRED);

    channel.onmessage = ({ data }: MessageEvent<unknown>) => {
      const result = tabFocusMessageSchema.safeParse(data);

      if (!result.success) {
        return;
      }

      const { type, tabId: senderTabId } = result.data;

      if (type === TabFocusMessageEnum.FOCUSED) {
        otherFocusedTabIdRef.current = senderTabId;
      } else if (type === TabFocusMessageEnum.BLURRED) {
        // Another tab may have taken focus before this message arrived.
        if (otherFocusedTabIdRef.current === senderTabId) {
          otherFocusedTabIdRef.current = null;
        }
      } else if (isTabFocused()) {
        send(TabFocusMessageEnum.FOCUSED);
      }
    };

    window.addEventListener("focus", announce);
    window.addEventListener("blur", announce);
    document.addEventListener("visibilitychange", announce);
    window.addEventListener("pageshow", announce);
    window.addEventListener("pagehide", announceBlurred);

    announce();
    send(TabFocusMessageEnum.WHO_IS_FOCUSED);

    return () => {
      announceBlurred();
      window.removeEventListener("focus", announce);
      window.removeEventListener("blur", announce);
      document.removeEventListener("visibilitychange", announce);
      window.removeEventListener("pageshow", announce);
      window.removeEventListener("pagehide", announceBlurred);
      channel.close();
      otherFocusedTabIdRef.current = null;
    };
  }, []);

  return useCallback((): FocusedTabEnum => {
    if (isTabFocused()) {
      return FocusedTabEnum.THIS;
    }

    return otherFocusedTabIdRef.current === null
      ? FocusedTabEnum.NONE
      : FocusedTabEnum.OTHER;
  }, []);
}
